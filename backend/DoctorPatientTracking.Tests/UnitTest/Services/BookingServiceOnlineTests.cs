using DoctorPatientTracking.API.Tenant;
using DoctorPatientTracking.Domain.Abstractions.Specifications;
using DoctorPatientTracking.Services.Implementation;
using DoctorPatientTracking.Services.Mappers;
using DoctorPatientTracking.ServicesAbstraction.Contracts;
using DoctorPatientTracking.Shared.Dtos.Booking;
using DoctorPatientTracking.Shared.Dtos.Paymob;
using Microsoft.AspNetCore.Identity;

namespace DoctorPatientTracking.Tests.UnitTest.Services
{
    public class BookingServiceOnlineTests
    {
        private readonly Mock<IUnitOfWork> _unitOfWork = new();
        private readonly Mock<UserManager<ApplicationUser>> _userManager = TestHelpers.CreateUserManager();
        private readonly TenantProvider _tenant = TestHelpers.CreateTenant();
        private readonly Mock<IHolidaysRepo> _holidaysRepo = new();
        private readonly Mock<IBookingRepo> _bookingRepo = new();
        private readonly Mock<IPaymobServices> _paymob = new();
        private readonly BookingMapper _mapper = new();

        private BookingService CreateService() => new(
            _unitOfWork.Object,
            _userManager.Object,
            _tenant,
            _holidaysRepo.Object,
            _bookingRepo.Object,
            _paymob.Object,
            _mapper);

        [Fact]
        public async Task CreateOnlineBooking_ValidRequest_CreatesPendingBookingAndReturnsPaymobUrl()
        {
            var today = TestHelpers.Today;
            var service = Builders.Service(price: 250m, active: true);
            var patient = Builders.Patient();
            patient.TenantId = _tenant.TenantId;

            _holidaysRepo.Setup(h => h.GetByDate(today)).ReturnsAsync((ClinicClosedDate?)null);

            var daysRepo = _unitOfWork.Repo<DaysTimeWork>();
            daysRepo.Setup(r => r.GetAllAsync(false))
                .ReturnsAsync([new DaysTimeWork { Day = today.ToClinicDay() }]);

            var serviceRepo = _unitOfWork.Repo<ClinicService>();
            serviceRepo.Setup(r => r.GetByIdAsync(service.Id)).ReturnsAsync(service);

            _userManager.Setup(u => u.FindByIdAsync(patient.Id.ToString())).ReturnsAsync(patient);

            var queueRepo = _unitOfWork.Repo<ClinicQueue>();
            queueRepo.Setup(r => r.GetByIdAsync(It.IsAny<ISpecification<ClinicQueue>>()))
                .ReturnsAsync((ClinicQueue?)null);

            var bookingRepo = _unitOfWork.Repo<Booking>();

            _paymob.Setup(p => p.CreatePaymentLinkAsync(250m, It.IsAny<PaymobBillingData?>()))
                .ReturnsAsync(new PaymobPaymentResult("https://paymob.test/iframe?payment_token=tok", "123456"));

            var sut = CreateService();
            var result = await sut.CreateOnlineBooking(patient.Id, new CreateOnlineBookingDto
            {
                ClinicServiceId = service.Id,
                AppointmentDate = today
            });

            Assert.True(result.IsSuccess);
            Assert.NotNull(result.Data);
            Assert.Equal("https://paymob.test/iframe?payment_token=tok", result.Data!.PaymentUrl);
            Assert.Equal("123456", result.Data.OrderId);
            Assert.Equal(PaymentMethod.Online, result.Data.Booking.PaymentMethod);
            Assert.Equal(BookingStatus.Pending, result.Data.Booking.BookingStatus);
            Assert.Equal(1, result.Data.Booking.QueueNumber);

            queueRepo.Verify(r => r.AddAsync(It.Is<ClinicQueue>(q =>
                q.PatientId == patient.Id && q.Status == ClinicQueueStatus.Waiting)), Times.Once);
            bookingRepo.Verify(r => r.AddAsync(It.Is<Booking>(b =>
                b.OrderId == "123456" && b.Status == BookingStatus.Pending && b.PaymentMethod == PaymentMethod.Online)), Times.Once);
            _unitOfWork.Verify(u => u.SaveChanagesAsync(), Times.Once);
        }

        [Fact]
        public async Task CreateOnlineBooking_AlreadyHasActiveQueue_ThrowsConflictException()
        {
            var today = TestHelpers.Today;
            var service = Builders.Service();
            var patient = Builders.Patient();
            patient.TenantId = _tenant.TenantId;

            _holidaysRepo.Setup(h => h.GetByDate(today)).ReturnsAsync((ClinicClosedDate?)null);
            _unitOfWork.Repo<DaysTimeWork>().Setup(r => r.GetAllAsync(false))
                .ReturnsAsync([new DaysTimeWork { Day = today.ToClinicDay() }]);
            _unitOfWork.Repo<ClinicService>().Setup(r => r.GetByIdAsync(service.Id)).ReturnsAsync(service);
            _userManager.Setup(u => u.FindByIdAsync(patient.Id.ToString())).ReturnsAsync(patient);

            _unitOfWork.Repo<ClinicQueue>()
                .Setup(r => r.GetByIdAsync(It.IsAny<ISpecification<ClinicQueue>>()))
                .ReturnsAsync(Builders.Queue(patient));

            var sut = CreateService();

            await Assert.ThrowsAsync<ConflictException>(() => sut.CreateOnlineBooking(patient.Id, new CreateOnlineBookingDto
            {
                ClinicServiceId = service.Id,
                AppointmentDate = today
            }));
        }

        [Fact]
        public async Task HandlePaymobWebhookAsync_ValidSuccessWebhook_MarksBookingCompleted()
        {
            var bookingTenantId = Guid.NewGuid();
            var booking = new Booking
            {
                Id = Guid.NewGuid(),
                TenantId = bookingTenantId,
                OrderId = "998877",
                Status = BookingStatus.Pending,
                PaymentMethod = PaymentMethod.Online,
                ClinicQueue = new ClinicQueue { Id = Guid.NewGuid(), TenantId = bookingTenantId, Status = ClinicQueueStatus.Waiting }
            };

            var webhook = new PaymobWebhookResponse
            {
                Type = "TRANSACTION",
                Obj = new PaymobTransaction
                {
                    Id = 554433,
                    Success = true,
                    Pending = false,
                    ErrorOccured = false,
                    Order = new PaymobOrder { Id = 998877 }
                }
            };

            _paymob.Setup(p => p.VerifyHmac(webhook.Obj, "valid-hmac")).Returns(true);
            _bookingRepo.Setup(r => r.GetByOrderIdIgnoringTenantAsync("998877")).ReturnsAsync(booking);
            var bookingGenericRepo = _unitOfWork.Repo<Booking>();

            var sut = CreateService();
            var handled = await sut.HandlePaymobWebhookAsync("valid-hmac", webhook);

            Assert.True(handled);
            Assert.Equal(BookingStatus.Completed, booking.Status);
            Assert.Equal("554433", booking.TransactionId);
            Assert.NotNull(booking.PaidAt);
            Assert.Equal(bookingTenantId, _tenant.TenantId);
            bookingGenericRepo.Verify(r => r.Update(booking), Times.Once);
            _unitOfWork.Verify(u => u.SaveChanagesAsync(), Times.Once);
        }

        [Fact]
        public async Task HandlePaymobWebhookAsync_InvalidHmac_ReturnsFalseWithoutUpdating()
        {
            var webhook = new PaymobWebhookResponse
            {
                Type = "TRANSACTION",
                Obj = new PaymobTransaction { Id = 1, Success = true, Order = new PaymobOrder { Id = 998877 } }
            };

            _paymob.Setup(p => p.VerifyHmac(webhook.Obj, "bad-hmac")).Returns(false);

            var sut = CreateService();
            var handled = await sut.HandlePaymobWebhookAsync("bad-hmac", webhook);

            Assert.False(handled);
            _bookingRepo.Verify(r => r.GetByOrderIdIgnoringTenantAsync(It.IsAny<string>()), Times.Never);
        }

        [Fact]
        public async Task HandlePaymobWebhookAsync_FailedPaymentWebhook_CancelsBookingAndQueue()
        {
            var bookingTenantId = Guid.NewGuid();
            var queue = new ClinicQueue { Id = Guid.NewGuid(), TenantId = bookingTenantId, Status = ClinicQueueStatus.Waiting };
            var booking = new Booking
            {
                Id = Guid.NewGuid(),
                TenantId = bookingTenantId,
                OrderId = "998877",
                Status = BookingStatus.Pending,
                PaymentMethod = PaymentMethod.Online,
                ClinicQueue = queue
            };

            var webhook = new PaymobWebhookResponse
            {
                Type = "TRANSACTION",
                Obj = new PaymobTransaction
                {
                    Id = 776655,
                    Success = false,
                    Pending = false,
                    ErrorOccured = true,
                    Order = new PaymobOrder { Id = 998877 }
                }
            };

            _paymob.Setup(p => p.VerifyHmac(webhook.Obj, "valid-hmac")).Returns(true);
            _bookingRepo.Setup(r => r.GetByOrderIdIgnoringTenantAsync("998877")).ReturnsAsync(booking);
            var bookingGenericRepo = _unitOfWork.Repo<Booking>();
            var queueGenericRepo = _unitOfWork.Repo<ClinicQueue>();

            var sut = CreateService();
            var handled = await sut.HandlePaymobWebhookAsync("valid-hmac", webhook);

            Assert.False(handled);
            Assert.Equal(BookingStatus.Cancelled, booking.Status);
            Assert.Equal(ClinicQueueStatus.Cancelled, queue.Status);
            Assert.Equal("776655", booking.TransactionId);
            bookingGenericRepo.Verify(r => r.Update(booking), Times.Once);
            queueGenericRepo.Verify(r => r.Update(queue), Times.Once);
            _unitOfWork.Verify(u => u.SaveChanagesAsync(), Times.Once);
        }
    }
}
