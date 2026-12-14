namespace DoctorPatientTracking.Domain.Abstractions
{
    public interface ITenantRepo
    {
        Task<bool> CheckFoundSubDomain(string subDomain);
    }
}