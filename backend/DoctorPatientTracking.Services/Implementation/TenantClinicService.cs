using DoctorPatientTracking.Shared.Dtos.Clinic;
using DoctorPatientTracking.Shared.Enums;
using Microsoft.AspNetCore.Identity;

namespace DoctorPatientTracking.Services.Implementation
{
    public class TenantClinicService(ITenantRepo _tenantRepo, IUnitOfWork _unitOfWork,
        UserManager<ApplicationUser> _userManager, UserMapper _mapper, IOtpService _otpService) : ITenantClinicService
    {
        public async Task<ApiResponse<bool>> CreateClinic(CreateClinicRequest request)
        {
            if (await _tenantRepo.CheckFoundSubDomain(request.Subdomain))
                throw new BadRequestException("This Subdomain is already founded");
            int CountMonths = ConertDurationOfSubscription(request.DurationOfSubscription);
            var tenant = new TenantClinic
            {
                Id = Guid.CreateVersion7(),
                AddressDetails = request.AddressDetails,
                AddressLocationUrl = request.AddressLocationUrl,
                City = request.City,
                Email = request.Email,
                Governorate = request.Governorate,
                NameOfClinic = request.NameOfClinic,
                PhoneNumber = request.PhoneNumber,
                Specialty = request.Specialty,
                Subdomain = request.Subdomain,
                LogoUrl = null,
                CreatedAt = DateTime.UtcNow,
                Status = Shared.Enums.TenantStatus.Active,// Just test , change before real production
                SubscriptionExpiryDate = DateOnly.FromDateTime(DateTime.UtcNow.AddMonths(CountMonths))
            };
            await _unitOfWork.GetGenericRepo<TenantClinic>().AddAsync(tenant);

            ApplicationUser doctor = _mapper.ToEntity(request.Doctor);
            doctor.TenantId = tenant.Id;
            doctor.UserName = Helper.NormalizUserName(request.Doctor.Phone, tenant.Id);
            doctor.PhoneNumber = Helper.NormalizePhone(request.Doctor.Phone);
            var result = await _userManager.CreateAsync(doctor, request.Doctor.Password);
            if (!result.Succeeded)
            {
                var errors = string.Join(", ", result.Errors.Select(e => e.Description));
                throw new BadRequestException($"Failed to register {doctor.FirstName} : {errors}");
            }
            await _userManager.AddToRoleAsync(doctor, "Doctor");
            await _unitOfWork.SaveChanagesAsync();

            await _otpService.SendOtp(doctor.Id, doctor.Email!);
            return ApiResponse<bool>.Success(true, "Sent your otp.");
        }

        private int ConertDurationOfSubscription(DurationOfSubscription duration)
        {
            int CountMonths = 0;
            CountMonths = duration switch
            {
                DurationOfSubscription.Monthly => 1,
                DurationOfSubscription.Threemonths => 3,
                DurationOfSubscription.Sixmonths => 6,
                DurationOfSubscription.Yearly => 12,
                DurationOfSubscription.TwoYears => 24,
                DurationOfSubscription.TreeYears => 36,
                _ => 0
            };
            return CountMonths;
        }
    }
}