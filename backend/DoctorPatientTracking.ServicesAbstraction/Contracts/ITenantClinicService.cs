using DoctorPatientTracking.Shared.Dtos.Clinic;

namespace DoctorPatientTracking.ServicesAbstraction.Contracts
{
    public interface ITenantClinicService
    {
        Task<ApiResponse<bool>> CreateClinic(CreateClinicRequest request);
    }
}