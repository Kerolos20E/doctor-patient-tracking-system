using DoctorPatientTracking.Shared.Settings;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using System.Security.Cryptography;
using System.Text;

namespace DoctorPatientTracking.Services.Implementation
{
    public class OtpService(
        IMemoryCache _cache,
        IConfiguration config,
        IMailingService _mailing,
        UserManager<ApplicationUser> _userManager,
        ITenantProvider _tenant) : IOtpService
    {
        private static readonly TimeSpan Ttl = TimeSpan.FromMinutes(10);
        private const int MaxAttempts = 5;
        private readonly byte[] _secret = Encoding.UTF8.GetBytes(
            !string.IsNullOrWhiteSpace(config["Otp:Secret"])
                ? config["Otp:Secret"]!
                : throw new InvalidOperationException("Otp:Secret configuration is missing."));

        private static string Key(Guid userId) => $"otp:{userId.ToString()}";

        private string Hash(Guid userId, string otp)
        {
            using var hmac = new HMACSHA256(_secret);
            var bytes = hmac.ComputeHash(Encoding.UTF8.GetBytes($"{userId.ToString()}:{otp}"));
            return Convert.ToHexString(bytes);
        }

        public async Task SendOtp(Guid userId, string email)
        {
            var otp = RandomNumberGenerator.GetInt32(100_000, 1_000_000).ToString("D6");
            var record = new OtpRecord(Hash(userId, otp), DateTime.UtcNow.Add(Ttl), 0);
            _cache.Set(Key(userId), record, Ttl);
            await _mailing.SendMessage(email, "Verify OTP.", otp);
        }

        public async Task<bool> VerifyOtp(Guid userId, string otp)
        {
            if (!_cache.TryGetValue(Key(userId), out OtpRecord? record) || record is null) return false;

            if (DateTime.UtcNow > record.ExpiresAt)
            {
                _cache.Remove(Key(userId));
                return false;
            }

            if (record.Attempts >= MaxAttempts)
            {
                _cache.Remove(Key(userId));
                return false;
            }

            record = record with { Attempts = record.Attempts + 1 };
            _cache.Set(Key(userId), record, record.ExpiresAt - DateTime.UtcNow);

            var input = Encoding.UTF8.GetBytes(Hash(userId, otp));
            var saved = Encoding.UTF8.GetBytes(record.Hash);

            if (!CryptographicOperations.FixedTimeEquals(input, saved))
                return false;

            var user = await _userManager.Users
                .IgnoreQueryFilters()
                .FirstOrDefaultAsync(u => u.Id == userId);

            if (user is null)
                return false;

            if (!_tenant.HasTenant)
                _tenant.SetTenant(user.TenantId);

            _cache.Remove(Key(userId));

            if (!user.EmailConfirmed)
            {
                user.EmailConfirmed = true;
                var updateResult = await _userManager.UpdateAsync(user);
                if (!updateResult.Succeeded)
                    return false;
            }

            return true;
        }
    }
}