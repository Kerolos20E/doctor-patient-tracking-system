namespace DoctorPatientTracking.ServicesAbstraction.Contracts
{
    public interface IMailingService
    {
        Task SendMessage(string to, string subject, string body);
    }
}