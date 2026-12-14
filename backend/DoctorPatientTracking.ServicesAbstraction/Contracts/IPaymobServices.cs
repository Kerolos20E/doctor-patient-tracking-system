using DoctorPatientTracking.Shared.Dtos.Paymob;

namespace DoctorPatientTracking.ServicesAbstraction.Contracts
{
    public interface IPaymobServices
    {
        Task<string> GetPeymentLinkAsync(decimal amount);

        Task<PaymobPaymentResult> CreatePaymentLinkAsync(decimal amount, PaymobBillingData? billingData = null);

        bool VerifyHmac(PaymobTransaction? model, string receivedHmac);
    }
}