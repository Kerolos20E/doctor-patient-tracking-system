using DoctorPatientTracking.Domain.Exceptions;
using DoctorPatientTracking.Shared.Dtos.Clinic;
using FluentValidation;

namespace DoctorPatientTracking.Presentation.Controllers
{
    [ApiController]
    [Route("api/onboarding")]
    public class TenantClinicController(ITenantClinicService _clinicService,
        IValidator<CreateClinicRequest> _validator) : ControllerBase
    {
        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<ActionResult<ApiResponse<bool>>> Register(CreateClinicRequest request)
        {
            var check = _validator.Validate(request);
            if (!check.IsValid)
            {
                string errors = string.Join(',', check.Errors.Select(e => e.ErrorMessage));
                throw new BadRequestException(errors);
            }
            var result = await _clinicService.CreateClinic(request);
            return Ok(result);
        }
    }
}