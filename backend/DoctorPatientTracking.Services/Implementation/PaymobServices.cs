using DoctorPatientTracking.Shared.Settings;
using Microsoft.Extensions.Options;
using System.Net.Http.Json;

namespace DoctorPatientTracking.Services.Implementation
{
    public class PaymobServices(IOptions<Paymob> _pyamob, HttpClient _httpClient) : IPaymobServices
    {
        private class AutTokenResponse
        {
            public string token { get; set; } = string.Empty;
        };

        public async Task<string> GetAuthTokenAsync()
        {
            string url = $"{_pyamob.Value.BaseUrl}/api/auth/tokens";
            try
            {
                var response = await _httpClient.PostAsJsonAsync(
                    url,
                    new { api_key = _pyamob.Value.ApiKey }
                );
                if (!response.IsSuccessStatusCode)
                    throw new BadRequestException($"Faild to get auth token: {response.ReasonPhrase}");
                var result = await response.Content.ReadFromJsonAsync<AutTokenResponse>();
                return result?.token ?? throw new BadRequestException("Auth token is null");
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.GetType().FullName);
                Console.WriteLine(ex.Message);
                Console.WriteLine(ex.InnerException?.Message);

                throw;
            }
        }
    }
}