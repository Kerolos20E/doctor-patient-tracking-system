using DoctorPatientTracking.Shared.Enums;

namespace DoctorPatientTracking.Shared.Dtos.User
{
    public record RegisterDto
    {
        public string Email { get; init; } = string.Empty;
        public string Password { get; init; } = string.Empty;
        public string ConfirmedPassword { get; init; } = string.Empty;
        public string Phone { get; init; } = string.Empty;
        public string FirstName { get; init; } = string.Empty;
        public string LastName { get; init; } = string.Empty;
        public Gender Gender { get; init; }
        public DateOnly BirthDate { get; init; }
        public string? PhotoUrl { get; init; }
    }
}