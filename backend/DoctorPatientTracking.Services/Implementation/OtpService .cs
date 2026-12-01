using DoctorPatientTracking.Shared.Settings;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using System.Security.Cryptography;
using System.Text;

namespace DoctorPatientTracking.Services.Implementation
{
    public class OtpService(IMemoryCache _cache, IConfiguration config, IMailingService _mailing, IUnitOfWork _unitOfWork) : IOtpService
    {
        private static readonly TimeSpan Ttl = TimeSpan.FromMinutes(10);
        private const int MaxAttempts = 5;
        private readonly byte[] _secret = Encoding.UTF8.GetBytes(config["Otp:Secret"]!);

        private static string Key(Guid userId) => $"otp:{userId.ToString()}";

        private string Hash(Guid userId, string otp)
        {
            using var hmac = new HMACSHA256(_secret);
            var bytes = hmac.ComputeHash(Encoding.UTF8.GetBytes($"{userId.ToString()}:{otp}"));
            return Convert.ToHexString(bytes);
        }

        public void SendOtp(Guid userId, string email)
        {
            var otp = RandomNumberGenerator.GetInt32(1_000_00, 9_999_99).ToString("D6");
            var record = new OtpRecord(Hash(userId, otp), DateTime.UtcNow.Add(Ttl), 0);
            _cache.Set(Key(userId), record, Ttl);
            _mailing.SendMessage(email, "Verfiy OTP.", otp);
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

            _cache.Remove(Key(userId));
            var user = await _unitOfWork.GetGenericRepo<ApplicationUser>().GetByIdAsync(userId);
            user.EmailConfirmed = true;
            _unitOfWork.GetGenericRepo<ApplicationUser>().Update(user);
            await _unitOfWork.SaveChanagesAsync();
            return true;
        }
    }
}