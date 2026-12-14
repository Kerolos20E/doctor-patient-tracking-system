namespace DoctorPatientTracking.Persistence.Repositories
{
    public class BookingRepo(ApplicationDbContext _dbContext) : IBookingRepo
    {
        public async Task<Booking?> GetByOrderIdIgnoringTenantAsync(string orderId)
            => await _dbContext.Bookings
                .IgnoreQueryFilters()
                .Include(b => b.ClinicQueue)
                .FirstOrDefaultAsync(b => b.OrderId == orderId);
    }
}
