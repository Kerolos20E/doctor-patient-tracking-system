using DoctorPatientTracking.Shared.Dtos.Paymob;

namespace DoctorPatientTracking.ServicesAbstraction.Contracts
{
    public interface IPaymobServices
    {
        Task<string> GetPeymentLinkAsync(decimal amount);

        bool VerifyHmac(PaymobTransaction? model, string receivedHmac);
    }
}