using DoctorPatientTracking.Shared.Settings;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;

namespace DoctorPatientTracking.Services.Implementation
{
    public class MailingService(IOptions<Mailing> _email) : IMailingService
    {
        public async Task SendMessage(string to, string subject, string body)
        {
            var value = _email.Value;
            var email = new MimeMessage
            {
                Sender = MailboxAddress.Parse(_email.Value.SenderEmail),
                Subject = subject
            };

            email.To.Add(MailboxAddress.Parse(to));
            email.From.Add(new MailboxAddress(_email.Value.DisplayName, _email.Value.SenderEmail));

            var builder = new BodyBuilder();
            builder.HtmlBody = body;
            email.Body = builder.ToMessageBody();

            using var smtp = new SmtpClient();
            smtp.Connect(_email.Value.Host, _email.Value.Port, SecureSocketOptions.StartTls);
            smtp.Authenticate(_email.Value.SenderEmail, _email.Value.Password);
            await smtp.SendAsync(email);

            smtp.Disconnect(true);
        }
    }
}