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
                amount_cents = Convert.ToInt64(amount * 100),
                currency = "EGP",
                items = new object[] { }
            });
            if (!response.IsSuccessStatusCode)
                throw new BadRequestException($"Failed to create Paymob order: {response.ReasonPhrase}");

            var result = await response.Content.ReadFromJsonAsync<OrderResponse>() ??
                throw new BadRequestException("Paymob order response is null");

            return result.Id;
        }

        private async Task<string> GetPaymentKeysAsync(
            decimal amount,
            string authToken,
            int orderId,
            PaymobBillingData? billingData)
        {
            string url = $"{_pyamob.Value.BaseUrl}/api/acceptance/payment_keys";
            var billing = billingData ?? new PaymobBillingData();
            var response = await _httpClient.PostAsJsonAsync(url, new
            {
                auth_token = authToken,
                amount_cents = Convert.ToInt64(amount * 100),
                expiration = 3600,
                order_id = orderId,
                billing_data = new
                {
                    apartment = "NA",
                    first_name = string.IsNullOrWhiteSpace(billing.FirstName) ? "NA" : billing.FirstName,
                    last_name = string.IsNullOrWhiteSpace(billing.LastName) ? "NA" : billing.LastName,
                    street = "NA",
                    building = "NA",
                    phone_number = string.IsNullOrWhiteSpace(billing.PhoneNumber) ? "+201000000000" : billing.PhoneNumber,
                    city = "NA",
                    country = "EG",
                    email = string.IsNullOrWhiteSpace(billing.Email) ? "patient@clinic.local" : billing.Email,
                    floor = "NA",
                    state = "NA",
                    shipping_method = "NA",
                    postal_code = "NA"
                },
                currency = "EGP",
                integration_id = _pyamob.Value.IntegrationId
            });

            if (!response.IsSuccessStatusCode)
                throw new BadRequestException($"Failed to get Paymob payment key: {response.ReasonPhrase}");

            var result = await response.Content.ReadFromJsonAsync<PeymentKeysResponse>() ??
                throw new BadRequestException("Paymob payment key response is null");

            return result.token;
        }

        public async Task<string> GetPeymentLinkAsync(decimal amount)
        {
            var result = await CreatePaymentLinkAsync(amount);
            return result.PaymentUrl;
        }

        public async Task<PaymobPaymentResult> CreatePaymentLinkAsync(decimal amount, PaymobBillingData? billingData = null)
        {
            string authToken = await GetAuthTokenAsync();
            int orderId = await CreateOrderAsync(amount, authToken);
            string paymentToken = await GetPaymentKeysAsync(amount, authToken, orderId, billingData);

            string link = $"{_pyamob.Value.BaseUrl}/api/acceptance/iframes/{_pyamob.Value.IframedId}?payment_token={paymentToken}";
            return new PaymobPaymentResult(link, orderId.ToString(CultureInfo.InvariantCulture));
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