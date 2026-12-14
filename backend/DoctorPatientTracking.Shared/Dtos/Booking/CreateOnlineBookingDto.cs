namespace DoctorPatientTracking.Shared.Dtos.Booking
{
    public record CreateOnlineBookingDto
    {
        public Guid ClinicServiceId { get; init; }
        public DateOnly AppointmentDate { get; init; }
    }
}
