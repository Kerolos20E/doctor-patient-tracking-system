namespace DoctorPatientTracking.Shared.Dtos.Paymob
{
    public record PaymobBillingData
    {
        public string FirstName { get; init; } = "NA";
        public string LastName { get; init; } = "NA";
        public string Email { get; init; } = "patient@clinic.local";
        public string PhoneNumber { get; init; } = "+201000000000";
    }
}
