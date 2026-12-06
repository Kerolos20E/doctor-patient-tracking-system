using System.Text.Json.Serialization;

namespace DoctorPatientTracking.Shared.Dtos.Paymob
{
    public class PaymobSourceData
    {
        public string Pan { get; set; } = null!;

        [JsonPropertyName("sub_type")]
        public string SubType { get; set; } = null!;

        public string Type { get; set; } = null!;
    }
}