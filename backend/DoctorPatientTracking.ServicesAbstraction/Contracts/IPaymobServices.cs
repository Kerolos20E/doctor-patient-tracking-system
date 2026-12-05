namespace DoctorPatientTracking.ServicesAbstraction.Contracts
{
    public interface IPaymobServices
    {
        public Task<string> GetAuthTokenAsync();
    }
}