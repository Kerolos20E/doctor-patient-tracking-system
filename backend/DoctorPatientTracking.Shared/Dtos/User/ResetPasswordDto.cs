namespace DoctorPatientTracking.Shared.Dtos.User
{
    public record ResetPasswordDto(string Email, string Otp, string NewPassword);
}