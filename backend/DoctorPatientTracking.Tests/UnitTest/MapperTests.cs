using DoctorPatientTracking.Shared.Dtos.Clinic;
using DoctorPatientTracking.Shared.Dtos.ClinicService;
using DoctorPatientTracking.Shared.Dtos.User;

namespace DoctorPatientTracking.Tests.UnitTest
{
    public class MapperTests
    {
        [Theory]
        [InlineData(true)]
        [InlineData(false)]
        public void Secretary_ToDto_CopiesIsSecretaryParameter(bool isSecretary)
        {
            var user = Builders.Patient();

            var dto = new SecretaryMapper().ToDto(user, isSecretary);

            Assert.Equal(isSecretary, dto.IsSecretary);
            Assert.Equal("Ali Hassan", dto.FullName);
            Assert.Equal(user.PhoneNumber, dto.PhoneNumber);
            Assert.Equal(user.Id, dto.Id);
        }

        [Fact]
        public void Booking_ToPosition_MapsQueueNumberAndPeopleAhead()
        {
            var queue = Builders.Queue(number: 7);

            var dto = new BookingMapper().ToPosition(queue, 3);

            Assert.Equal(7, dto.YourQueueNumber);
            Assert.Equal(3, dto.PeopleAheadOfYou);
        }

        [Fact]
        public void Booking_ToQueueItem_FlattensPatient_AndNullPhoneBecomesEmpty()
        {
            var patient = Builders.Patient();
            patient.PhoneNumber = null;
            var queue = Builders.Queue(patient, number: 2);

            var dto = new BookingMapper().ToQueueItem(queue);

            Assert.Equal(queue.Id, dto.ClinicQueueId);
            Assert.Equal("Ali Hassan", dto.PatientFullName);
            Assert.Equal(string.Empty, dto.PatientPhone);
        }

        [Fact]
        public void User_ToEntity_NormalizesPhone_AndNeverMapsPasswords()
        {
            var dto = new RegisterDto
            {
                Email = "a@b.com",
                Password = "P@ssw0rd",
                ConfirmedPassword = "P@ssw0rd",
                Phone = "+201001234567",
                FirstName = "A",
                LastName = "B",
                Gender = Gender.Female,
                BirthDate = new DateOnly(1995, 5, 5)
            };

            var entity = new UserMapper().ToEntity(dto);

            Assert.Equal(dto.Phone, entity.PhoneNumber);
            Assert.Equal(dto.Email, entity.Email);
            Assert.Equal(Gender.Female, entity.Gender);
            Assert.Null(entity.PasswordHash);
            Assert.Equal(Guid.Empty, entity.TenantId);
        }

        [Fact]
        public void User_ToDto()
        {
            var user = Builders.Patient();

            var dto = new UserMapper().ToDto(user);

            Assert.Equal(user.Id, dto.Id);
            Assert.Equal("Ali Hassan", dto.FullName);
            Assert.Equal(user.Email, dto.Email);
            Assert.Equal(user.BirthDate, dto.BirthDate);
            Assert.Equal(user.PhoneNumber, dto.PhoneNumber);
        }

        [Fact]
        public void ClinicDetails_ApplyUpdate_DoesNotTouchProtectedFields()
        {
            var model = new TenantClinic
            {
                Id = Guid.NewGuid(),
                NameOfClinic = "Old",
                Subdomain = "old-clinic",
                Status = TenantStatus.Suspended,
                SubscriptionExpiryDate = new DateOnly(2027, 1, 1),
                CreatedAt = new DateTime(2026, 1, 1)
            };
            var id = model.Id;
            var dto = new UpdateClinicDetailsDto
            {
                NameOfClinic = "New",
                Specialty = "Cardio",
                Governorate = "Cairo",
                City = "Nasr City",
                PhoneNumber = "0123",
                Email = "c@c.com"
            };

            new ClinicDetailsMapper().ApplyUpdate(dto, model);

            Assert.Equal("New", model.NameOfClinic);
            Assert.Equal(id, model.Id);
            Assert.Equal("old-clinic", model.Subdomain);
            Assert.Equal(TenantStatus.Suspended, model.Status);
            Assert.Equal(new DateOnly(2027, 1, 1), model.SubscriptionExpiryDate);
        }

        [Fact]
        public void ClinicService_ToEntity_LeavesIdAndTenantEmpty_AndToDtoRoundTrips()
        {
            var mapper = new ClinicServiceMapper();
            var create = new CreteClinicServiceDto
            {
                Type = ClinicServiceType.Consultation,
                Description = "Follow up",
                Price = 150m,
                DurationInMinutes = 30,
                IsActive = false
            };

            var entity = mapper.ToEntity(create);
            entity.Id = Guid.NewGuid();
            var dto = mapper.ToDto(entity);

            Assert.Equal(Guid.Empty, entity.TenantId);
            Assert.Equal(entity.Id, dto.Id);
            Assert.Equal(ClinicServiceType.Consultation, dto.Type);
            Assert.Equal(150m, dto.Price);
            Assert.Equal(30, dto.DurationInMinutes);
            Assert.False(dto.IsActive);
        }

        [Fact]
        public void DoctorReview_ToResultDto_FallsBackToNameDictionary_WhenNavigationNotLoaded()
        {
            var queue = Builders.Queue();
            var medId = Guid.NewGuid();
            var review = new DoctorReview
            {
                Id = Guid.NewGuid(),
                ClinicQueue = queue,
                ClinicQueueId = queue.Id,
                Notes = "n",
                Medicines =
            {
                new DoctorReviewMedicine
                {
                    MedicinesId = medId, Medicines = null!,
                    Dosage = "500mg", TimesPerDay = 3, DurationInDays = 5
                }
            }
            };

            var dto = new DoctorReviewMapper().ToResultDto(review, new Dictionary<Guid, string> { [medId] = "Panadol" });

            Assert.Equal(review.Id, dto.ReviewId);
            Assert.Equal(queue.PatientId, dto.PatientId);
            Assert.Equal("Ali Hassan", dto.PatientFullName);
            Assert.Equal("Panadol", dto.Medicines.Single().MedicineName);
            Assert.Equal(medId, dto.Medicines.Single().MedicineId);
        }
    }
}