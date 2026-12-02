using System.ComponentModel.DataAnnotations;

namespace DoctorPatientTracking.Shared.Dtos.User
{
    public record EmailWithOtpDto(string otp)
    {
        [EmailAddress]
        public string Emial { get; init; } = string.Empty;
    }
}