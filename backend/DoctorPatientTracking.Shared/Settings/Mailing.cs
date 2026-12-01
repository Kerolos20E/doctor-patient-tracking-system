namespace DoctorPatientTracking.Shared.Settings
{
    public class Mailing
    {
        public string DisplayName { get; set; } = string.Empty;
        public string Host { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string SenderEmail { get; set; } = string.Empty;
        public int Port { get; set; }
    }
}