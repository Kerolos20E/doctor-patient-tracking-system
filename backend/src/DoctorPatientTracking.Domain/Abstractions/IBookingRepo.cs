using DoctorPatientTracking.Domain.Models;

namespace DoctorPatientTracking.Domain.Abstractions
{
    public interface IBookingRepo
    {
        Task<Booking?> GetByOrderIdIgnoringTenantAsync(string orderId);
    }
}
