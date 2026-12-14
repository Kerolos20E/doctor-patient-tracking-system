namespace DoctorPatientTracking.Persistence.Repositories
{
    public class TenantRepo(ApplicationDbContext _dbContext) : ITenantRepo
    {
        public async Task<bool> CheckFoundSubDomain(string subDomain)
            => await _dbContext.TenantClinics.AnyAsync(e => e.Subdomain == subDomain);
    }
}