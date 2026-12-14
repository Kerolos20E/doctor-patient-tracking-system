using DoctorPatientTracking.Shared.Dtos.Clinic;
using DoctorPatientTracking.Shared.Validator.User;
using FluentValidation;
using System.Text.RegularExpressions;

namespace DoctorPatientTracking.Shared.Validator.Clinc
{
    public class CreateClinicRequestValidator : AbstractValidator<CreateClinicRequest>
    {
        private static readonly string[] ReservedSubdomains ={"www", "api", "admin", "app", "mail", "portal",
            "support", "billing", "dashboard", "static", "cdn", "ftp"
        };

        private static readonly Regex SubdomainRegex =
            new(@"^[a-z0-9](?:[a-z0-9-]{1,28})[a-z0-9]$", RegexOptions.Compiled);

        private static readonly Regex MobileRegex = new(@"^01[0125]\d{8}$", RegexOptions.Compiled);
        private static readonly Regex LandlineRegex = new(@"^0(?:2\d{8}|[3-9]\d{7,8})$", RegexOptions.Compiled);

        public CreateClinicRequestValidator()
        {
            RuleFor(e => e.Email).NotNull().NotEmpty().EmailAddress().MaximumLength(300);
            RuleFor(e => e.NameOfClinic).NotNull().NotEmpty().MaximumLength(200);
            RuleFor(e => e.Specialty).NotNull().NotEmpty().MaximumLength(50);
            RuleFor(e => e.Governorate).NotNull().NotEmpty().MaximumLength(50);
            RuleFor(e => e.City).NotNull().NotEmpty().MaximumLength(50);
            RuleFor(e => e.AddressDetails).MaximumLength(300);
            RuleFor(e => e.AddressLocationUrl).MaximumLength(300);
            RuleFor(e => e.PhoneNumber).NotNull().NotEmpty().MaximumLength(30)
             .Must(BeValidEgyptianPhone)
             .WithMessage("Phone number must be a valid Egyptian mobile (01xxxxxxxxx) or landline number.");

            RuleFor(e => e.Subdomain).NotNull().NotEmpty()
            .MinimumLength(3).MaximumLength(30)
            .Must(s => SubdomainRegex.IsMatch(s))
                .WithMessage("Subdomain may only contain lowercase English letters, numbers, and hyphens (-), and must start and end with a letter or number.")
            .Must(s => !s.Contains("--"))
                .WithMessage("Subdomain must not contain consecutive hyphens.")
            .Must(s => !ReservedSubdomains.Contains(s))
                .WithMessage("This subdomain is reserved. Please choose another one.");

            RuleFor(e => e.Doctor).NotNull().SetValidator(new RegisterDtoValidator());
        }

        private static bool BeValidEgyptianPhone(string phone)
        {
            if (string.IsNullOrWhiteSpace(phone)) return false;

            var normalized = Regex.Replace(phone, @"[\s\-\(\)]", "");

            if (normalized.StartsWith("+20")) normalized = "0" + normalized[3..];
            else if (normalized.StartsWith("0020")) normalized = "0" + normalized[4..];

            return MobileRegex.IsMatch(normalized) || LandlineRegex.IsMatch(normalized);
        }
    }
}