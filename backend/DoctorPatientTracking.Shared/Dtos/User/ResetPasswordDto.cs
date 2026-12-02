using System.ComponentModel;
using System.ComponentModel.DataAnnotations;

namespace DoctorPatientTracking.Shared.Dtos.User
{
    public record ResetPasswordDto(string Otp)
    {
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        [PasswordPropertyText]
        public string NewPassword { get; set; } = string.Empty;
    }
}