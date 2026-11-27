using DoctorPatientTracking.Domain.Abstractions;
using DoctorPatientTracking.Domain.Exceptions;
using DoctorPatientTracking.Domain.Models;
using DoctorPatientTracking.Services.Implementation;
using DoctorPatientTracking.Services.Mappers;
using Moq;
using Xunit;

namespace DoctorPatientTracking.Tests.UnitTest.Services
{
    public class HolidaysServiceTest
    {
        private readonly Mock<IUnitOfWork> _unitOfWork;
        private readonly Mock<IGenericRepo<ClinicClosedDate>> _holidayRepo;
        private readonly Mock<IHolidaysRepo> _holidaysRepo;
        private readonly Mock<ITenantProvider> _tenant;
        private readonly HolidayMapper _mapper;
        private readonly HolidaysService _service;

        public HolidaysServiceTest()
        {
            _unitOfWork = new Mock<IUnitOfWork>();
            _holidayRepo = new Mock<IGenericRepo<ClinicClosedDate>>();
            _holidaysRepo = new Mock<IHolidaysRepo>();
            _tenant = new Mock<ITenantProvider>();
            _mapper = new HolidayMapper();

            _unitOfWork.Setup(e => e.GetGenericRepo<ClinicClosedDate>()).Returns(_holidayRepo.Object);
            _service = new HolidaysService(_unitOfWork.Object, _holidaysRepo.Object, _tenant.Object, _mapper);
        }

        [Fact]
        public async Task AddValidDate()
        {
            DateOnly date = DateOnly.FromDateTime(DateTime.Today).AddDays(1);

            var result = await _service.Add(date);

            Assert.True(result.IsSuccess);
            Assert.NotNull(result.Data);
            _unitOfWork.Verify(x => x.SaveChanagesAsync(), Times.AtLeast(1));
        }

        [Fact]
        public async Task AddUnvalidDate()
        {
            DateOnly date = DateOnly.FromDateTime(DateTime.Today).AddDays(-1);

            await Assert.ThrowsAsync<ForbiddenException>(() => _service.Add(date));
        }
    }
}