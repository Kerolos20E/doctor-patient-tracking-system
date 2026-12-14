using DoctorPatientTracking.Shared.Dtos.User;
using DoctorPatientTracking.Shared.Enums;

namespace DoctorPatientTracking.Shared.Dtos.Clinic
{
    public record CreateClinicRequest
    {
        public string NameOfClinic { get; init; } = string.Empty;
        public string Specialty { get; init; } = string.Empty;
        public string Governorate { get; init; } = string.Empty;
        public string City { get; init; } = string.Empty;
        public string? AddressDetails { get; init; }
        public string? AddressLocationUrl { get; init; }
        public string Subdomain { get; init; } = string.Empty;
        public string PhoneNumber { get; init; } = string.Empty;
        public string Email { get; init; } = string.Empty;
        public DurationOfSubscription DurationOfSubscription { get; set; }
        public RegisterDto Doctor { get; set; } = default!;
    }
}