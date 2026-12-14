using DoctorPatientTracking.Shared.Dtos.Booking;
using FluentValidation;

namespace DoctorPatientTracking.Shared.Validator.Booking
{
    public class CreateOnlineBookingDtoValidator : AbstractValidator<CreateOnlineBookingDto>
    {
        public CreateOnlineBookingDtoValidator()
        {
            RuleFor(e => e.ClinicServiceId).NotEmpty();
            RuleFor(e => e.AppointmentDate)
                .NotEmpty()
                .Equal(DateOnly.FromDateTime(DateTime.UtcNow))
                .WithMessage("Only Today is valid.");
        }
    }
}
