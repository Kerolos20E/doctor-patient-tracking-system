namespace DoctorPatientTracking.Shared.Dtos.Booking
{
    public record OnlineBookingResultDto
    {
        public BookingResultDto Booking { get; init; } = default!;
        public string PaymentUrl { get; init; } = string.Empty;
        public string OrderId { get; init; } = string.Empty;
    }
}
