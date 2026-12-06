namespace DoctorPatientTracking.Shared.Dtos.Paymob
{
    public class PaymobWebhookResponse
    {
        public string Type { get; set; } = null!;
        public PaymobTransaction Obj { get; set; } = null!;
    }
}