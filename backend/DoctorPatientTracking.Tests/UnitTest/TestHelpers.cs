using DoctorPatientTracking.API.Tenant;
using DoctorPatientTracking.Domain.Abstractions;
using DoctorPatientTracking.Domain.Models;
using DoctorPatientTracking.Shared.Enums;
using DoctorPatientTracking.Tests.UnitTest;
using Microsoft.AspNetCore.Identity;
using Moq;

namespace DoctorPatientTracking.Tests.UnitTest
{
    public static class TestHelpers
    {
        public static DateOnly Today => DateOnly.FromDateTime(DateTime.UtcNow);

        public static Days ToClinicDay(this DateOnly date) => Enum.Parse<Days>(date.DayOfWeek.ToString());

        public static Mock<IGenericRepo<T>> Repo<T>(this Mock<IUnitOfWork> _unitOfWork) where T : class
        {
            var _repo = new Mock<IGenericRepo<T>>();
            _unitOfWork.Setup(u => u.GetGenericRepo<T>()).Returns(_repo.Object);
            return _repo;
        }

        public static TenantProvider CreateTenant(Guid? id = null)
        {
            var tenant = new TenantProvider();
            tenant.SetTenant(id ?? Guid.NewGuid());
            return tenant;
        }

        public static Mock<UserManager<ApplicationUser>> CreateUserManager()
        {
            var store = new Mock<IUserStore<ApplicationUser>>();
            return new Mock<UserManager<ApplicationUser>>(
                store.Object, null!, null!, null!, null!, null!, null!, null!, null!);
        }
    }
}

public static class Builders
{
    public static ClinicService Service(decimal price = 300, bool active = true) => new()
    {
        Id = Guid.NewGuid(),
        Type = ClinicServiceType.Examination,
        Price = price,
        IsActive = active
    };

    public static ApplicationUser Patient(Guid? id = null, string phone = "01001234567") => new()
    {
        Id = id ?? Guid.NewGuid(),
        FirstName = "Ali",
        LastName = "Hassan",
        PhoneNumber = phone,
        Email = "ali@test.com",
        Gender = Gender.Male,
        BirthDate = new DateOnly(1990, 1, 1)
    };

    public static ClinicQueue Queue(
        ApplicationUser? patient = null,
        ClinicQueueStatus status = ClinicQueueStatus.Waiting, int number = 1)
    {
        patient ??= Patient();
        return new ClinicQueue
        {
            Id = Guid.NewGuid(),
            Patient = patient,
            PatientId = patient.Id,
            Status = status,
            QueueNumber = number,
            AppointmentDate = TestHelpers.Today
        };
    }
}