using DoctorPatientTracking.Domain.Abstractions;
using DoctorPatientTracking.Domain.Exceptions;
using DoctorPatientTracking.Domain.Models;
using DoctorPatientTracking.Services.Implementation;
using DoctorPatientTracking.Services.Mappers;
using DoctorPatientTracking.Shared.Dtos.TimeWork;
using DoctorPatientTracking.Shared.Enums;
using Moq;
using Xunit;

namespace DoctorPatientTracking.Tests.UnitTest.Services
{
    public class TimeOfWorkServiceTests
    {
        private readonly Mock<IUnitOfWork> _unitOfWork = new();
        private readonly Mock<IDaysTimeWorkRepo> _workRepo = new();
        private readonly ITenantProvider _tenant = TestHelpers.CreateTenant();
        private readonly Mock<IGenericRepo<DaysTimeWork>> _repo;

        public TimeOfWorkServiceTests()
        {
            _repo = _unitOfWork.Repo<DaysTimeWork>();
            SetupIntersects(false);
            _unitOfWork.Setup(u => u.SaveChanagesAsync()).ReturnsAsync(1);
        }

        private TimeOfWorkService _service() => new(_unitOfWork.Object, _workRepo.Object, _tenant, new TimeOfWorkMapper());

        private void SetupIntersects(bool value) =>
       _workRepo.Setup(w => w.CheckInterval(It.IsAny<CreateOrUpdateDaysTimeWorkDto>(), It.IsAny<Guid?>()))
                .ReturnsAsync(value);

        private static CreateOrUpdateDaysTimeWorkDto Dto(string start, string end) => new()
        {
            Day = Days.Sunday,
            StartTime = TimeOnly.Parse(start),
            EndTime = TimeOnly.Parse(end)
        };

        [Theory]
        [InlineData("09:00", "11:00")]
        [InlineData("09:00", "17:00")]
        public async Task Add_WhenAtLeastTwoHours_Succeeds(string start, string end)
        {
            var result = await _service().Add(Dto(start, end));

            Assert.True(result.IsSuccess);
            _repo.Verify(r => r.AddAsync(It.IsAny<DaysTimeWork>()), Times.Once());
        }

        [Fact]
        public async Task Add_WhenStartAfterEnd_ForbiddenException()
        {
            var dto = Dto("12:00", "11:00");
            await Assert.ThrowsAsync<ForbiddenException>(() => _service().Add(dto));
        }

        [Fact]
        public async Task Add_WhenIntervalIntersectsExisting_ForbiddenException()
        {
            SetupIntersects(true);
            var dto = Dto("09:00", "12:00");
            await Assert.ThrowsAsync<ForbiddenException>(() => _service().Add(dto));
        }

        [Theory]
        [InlineData("11:00", "11:00")]
        [InlineData("09:01", "11:00")]
        public async Task Add_WhenLessThanTwoHours_BadRequestException(string start, string end)
        {
            var dto = Dto(start, end);
            await Assert.ThrowsAsync<BadRequestException>(() => _service().Add(dto));
        }

        [Fact]
        public async Task Update_WhenNotFound_NotFoundException()
        {
            _repo.Setup(e => e.GetByIdAsync(It.IsAny<Guid>())).ReturnsAsync((DaysTimeWork?)null);
            var dto = Dto("09:00", "12:00");
            await Assert.ThrowsAsync<NotFoundException>(() => _service().Update(dto, Guid.NewGuid()));
        }

        [Fact]
        public async Task Update_ExcludesTheSameRecordFromIntersectionCheck_AndAppliesChanges()
        {
            var existing = new DaysTimeWork { Id = Guid.NewGuid(), Day = Days.Monday, StartTime = new(8, 0), EndTime = new(12, 0) };
            _repo.Setup(r => r.GetByIdAsync(existing.Id)).ReturnsAsync(existing);

            await _service().Update(Dto("09:00", "13:00"), existing.Id);

            _workRepo.Verify(w => w.CheckInterval(It.IsAny<CreateOrUpdateDaysTimeWorkDto>(), existing.Id), Times.Once());
            Assert.Equal(new TimeOnly(9, 0), existing.StartTime);
            Assert.Equal(new TimeOnly(13, 0), existing.EndTime);
            Assert.Equal(Days.Sunday, existing.Day);
        }
    }
}