namespace DoctorPatientTracking.Shared.Settings
{
    public record OtpRecord(string Hash, DateTime ExpiresAt, int Attempts);
}