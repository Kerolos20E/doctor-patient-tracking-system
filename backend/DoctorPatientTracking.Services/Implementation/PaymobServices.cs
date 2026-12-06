using DoctorPatientTracking.Shared.Dtos.Paymob;
using DoctorPatientTracking.Shared.Settings;
using Microsoft.Extensions.Options;
using System.Globalization;
using System.Net.Http.Json;
using System.Security.Cryptography;
using System.Text;

namespace DoctorPatientTracking.Services.Implementation
{
    public class PaymobServices(IOptions<Paymob> _pyamob, HttpClient _httpClient) : IPaymobServices
    {
        private async Task<string> GetAuthTokenAsync()
        {
            string url = $"{_pyamob.Value.BaseUrl}/api/auth/tokens";
            var response = await _httpClient.PostAsJsonAsync(url, new { api_key = _pyamob.Value.ApiKey });
            if (!response.IsSuccessStatusCode)
                throw new BadRequestException($"Faild to get auth token: {response.ReasonPhrase}");

            var result = await response.Content.ReadFromJsonAsync<AutTokenResponse>()
                ?? throw new BadRequestException("Auth token is null");

            return result.token;
        }

        private async Task<int> CreateOrderAsync(decimal amount, string authToken)
        {
            string url = $"{_pyamob.Value.BaseUrl}/api/ecommerce/orders";
            var response = await _httpClient.PostAsJsonAsync(url, new
            {
                auth_token = authToken,
                delivery_needed = false,
                amount_cents = amount * 100,
                currency = "EGP",
                items = new object[] { }
            });
            if (!response.IsSuccessStatusCode)
                throw new BadRequestException($"Faild to get auth token: {response.ReasonPhrase}");

            var result = await response.Content.ReadFromJsonAsync<OrderResponse>() ??
                throw new BadRequestException("Auth token is null");

            return result.Id;
        }

        private async Task<string> GetPeymentKeysAsync(decimal amount)
        {
            string url = $"{_pyamob.Value.BaseUrl}/api/acceptance/payment_keys";
            string authToken = await GetAuthTokenAsync();
            var response = await _httpClient.PostAsJsonAsync(url, new
            {
                auth_token = authToken,
                amount_cents = amount * 100,
                expiration = 3600,
                order_id = await CreateOrderAsync(amount, authToken),
                billing_data = new
                {
                    apartment = "dumy",
                    first_name = "ala",
                    last_name = "zain",
                    street = "dumy",
                    building = "dumy",
                    phone_number = "+92345xxxxxxxx",
                    city = "dumy",
                    country = "dumy",
                    email = "ali@gmail.com",
                    floor = "dumy",
                    state = "dumy",
                    shipping_method = "dumy",
                    postal_code = "dumy"
                },
                currency = "EGP",
                integration_id = _pyamob.Value.IntegrationId
            });

            if (!response.IsSuccessStatusCode)
                throw new BadRequestException($"Faild to get auth token: {response.ReasonPhrase}");

            var result = await response.Content.ReadFromJsonAsync<PeymentKeysResponse>() ??
                throw new BadRequestException("Auth token is null");

            return result.token;
        }

        public async Task<string> GetPeymentLinkAsync(decimal amount)
        {
            string authToken = await GetAuthTokenAsync();
            int orderId = await CreateOrderAsync(amount, authToken);
            string paymentToken = await GetPeymentKeysAsync(amount);

            string link = $"{_pyamob.Value.BaseUrl}/api/acceptance/iframes/{_pyamob.Value.IframedId}?payment_token={paymentToken}";
            return link;
        }

        public bool VerifyHmac(PaymobTransaction? model, string receivedHmac)
        {
            if (model is null) return false;
            string hmacSecret = _pyamob.Value.Hmac;
            string concatenatedValues = string.Concat(
                model.AmountCents.ToString(CultureInfo.InvariantCulture),
                model.CreatedAt,
                model.Currency,
                Bool(model.ErrorOccured),
                Bool(model.HasParentTransaction),
                model.Id.ToString(CultureInfo.InvariantCulture),
                model.IntegrationId.ToString(CultureInfo.InvariantCulture),
                Bool(model.Is3DSecure),
                Bool(model.IsAuth),
                Bool(model.IsCapture),
                Bool(model.IsRefunded),
                Bool(model.IsStandalonePayment),
                Bool(model.IsVoided),
                model.Order.Id.ToString(CultureInfo.InvariantCulture),
                model.Owner.ToString(CultureInfo.InvariantCulture),
                Bool(model.Pending),
                model.SourceData.Pan,
                model.SourceData.SubType,
                model.SourceData.Type,
                Bool(model.Success)
            );
            using var hmac = new HMACSHA512(Encoding.UTF8.GetBytes(hmacSecret));
            byte[] hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(concatenatedValues));
            string computedHmac = Convert.ToHexString(hash).ToLowerInvariant();
            try
            {
                byte[] receivedBytes = Convert.FromHexString(receivedHmac);

                return CryptographicOperations.FixedTimeEquals(hash, receivedBytes);
            }
            catch (FormatException)
            {
                return false;
            }
        }

        private string Bool(bool value) => value ? "true" : "false";
    }
}