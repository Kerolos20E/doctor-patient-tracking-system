namespace DoctorPatientTracking.Presentation.Controllers
{
    public class TestEmailController(IMailingService mailing) : ApiController
    {
        [HttpPost]
        public async Task<ActionResult<bool>> SendEmailAsync(string to, string subject, string body)
        {
            await mailing.SendMessage(to, subject, body);
            return Ok(true);
        }
    }
}