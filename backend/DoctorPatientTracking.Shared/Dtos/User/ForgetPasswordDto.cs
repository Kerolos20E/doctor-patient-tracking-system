using System.ComponentModel.DataAnnotations;

namespace DoctorPatientTracking.Shared.Dtos.User
{
    public record ForgetPasswordDto()
    {
        [EmailAddress]
        public string Emial { get; init; } = string.Empty;
    }
}