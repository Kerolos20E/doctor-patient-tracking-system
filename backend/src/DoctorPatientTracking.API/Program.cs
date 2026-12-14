using DoctorPatientTracking.API.Tenant;
using DoctorPatientTracking.Domain.Abstractions;
using DoctorPatientTracking.Domain.Models;
using DoctorPatientTracking.Persistence;
using DoctorPatientTracking.Persistence.Data;
using DoctorPatientTracking.Persistence.Repositories;
using DoctorPatientTracking.Services.Implementation;
using DoctorPatientTracking.Services.Mappers;
using DoctorPatientTracking.ServicesAbstraction.Contracts;
using DoctorPatientTracking.Shared.Settings;
using DoctorPatientTracking.Shared.Validator.User;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using QuestPDF.Infrastructure;
using Scalar.AspNetCore;
using System.Text;

namespace DoctorPatientTracking.API;

public class Program
{
    public static async Task Main(string[] args)
    {
        QuestPDF.Settings.License = LicenseType.Community;
        QuestPDF.Settings.UseSystemFonts = true;
        QuestPDF.Settings.ThrowOnMissingTextGlyphs = false;

        var builder = WebApplication.CreateBuilder(args);

        #region Services

        builder.Services.AddControllers();
        builder.Services.AddOpenApi();
        builder.Services.AddMemoryCache();
        builder.Services.AddDbContext<ApplicationDbContext>(e =>
            e.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
        builder.Services.AddIdentity<ApplicationUser, IdentityRole<Guid>>(options =>
        {
            options.Password.RequireNonAlphanumeric = true;
            options.Password.RequireLowercase = true;
            options.Password.RequireUppercase = true;
            options.Password.RequireDigit = true;
            options.User.RequireUniqueEmail = true;
        }).AddEntityFrameworkStores<ApplicationDbContext>().AddDefaultTokenProviders();
        builder.Services.Configure<JWT>(builder.Configuration.GetSection("JWT"));
        builder.Services.Configure<Mailing>(builder.Configuration.GetSection("Mailing"));
        builder.Services.Configure<Paymob>(builder.Configuration.GetSection("Paymob"));
        builder.Services.AddHttpClient<IPaymobServices, PaymobServices>();
        builder.Services.AddAuthentication(options =>
        {
            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        }).AddJwtBearer(options =>
        {
            options.TokenValidationParameters = new()
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,
                ValidIssuer = builder.Configuration.GetRequiredSection("JWT")["Issuer"],
                ValidAudience = builder.Configuration.GetRequiredSection("JWT")["Audience"],
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration.GetRequiredSection("JWT")["SecretKey"]!)),
                ClockSkew = TimeSpan.Zero
            };
            options.Events = new JwtBearerEvents
            {
                OnTokenValidated = ctx =>
                {
                    var tenant = ctx.HttpContext.RequestServices.GetRequiredService<ITenantProvider>();
                    var tokenTenantValue = ctx.Principal?.FindFirst("tenant_id")?.Value;

                    if (Guid.TryParse(tokenTenantValue, out var tokenTenantId))
                    {
                        if (tenant.HasTenant)
                        {
                            if (tokenTenantId != tenant.TenantId)
                                ctx.Fail("Token does not belong to this clinic.");
                        }
                        else
                        {
                            tenant.SetTenant(tokenTenantId);
                        }
                    }
                    else
                    {
                        ctx.Fail("Token does not contain a valid clinic identity.");
                    }

                    return Task.CompletedTask;
                }
            };
        });
        builder.Services.AddScoped<ITenantProvider, TenantProvider>();
        builder.Services.AddScoped<IFileService, FileService>();
        builder.Services.AddScoped<IAuthenticationService, AuthenticationService>();
        builder.Services.AddScoped<IRefreshTokenRepo, RefreshTokenRepo>();
        builder.Services.AddScoped<IDataSeeding, DataSeeding>();
        builder.Services.AddScoped<IClinicServiceService, ClinicServiceService>();
        builder.Services.AddScoped<IClinicService, ClinicDetailsService>();
        builder.Services.AddScoped<ISecretaryService, SecretaryService>();
        builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
        builder.Services.AddScoped<ITimeOfWorkService, TimeOfWorkService>();
        builder.Services.AddScoped<IDaysTimeWorkRepo, DaysTimeWorkRepo>();
        builder.Services.AddScoped<ITenantRepo, TenantRepo>();
        builder.Services.AddScoped<ITenantClinicService, TenantClinicService>();
        builder.Services.AddScoped<IHolidaysService, HolidaysService>();
        builder.Services.AddScoped<IHolidaysRepo, HolidaysRepo>();
        builder.Services.AddScoped<IBookingService, BookingService>();
        builder.Services.AddScoped<IBookingRepo, BookingRepo>();
        builder.Services.AddScoped<IMedicineService, MedicineService>();
        builder.Services.AddScoped<IDoctorReviewService, DoctorReviewService>();
        builder.Services.AddScoped<IMailingService, MailingService>();
        builder.Services.AddScoped<IOtpService, OtpService>();
        builder.Services.AddScoped<UserMapper>();
        builder.Services.AddScoped<TimeOfWorkMapper>();
        builder.Services.AddScoped<ClinicServiceMapper>();
        builder.Services.AddScoped<SecretaryMapper>();
        builder.Services.AddScoped<ClinicDetailsMapper>();
        builder.Services.AddScoped<HolidayMapper>();
        builder.Services.AddScoped<BookingMapper>();
        builder.Services.AddScoped<DoctorReviewMapper>();
        builder.Services.AddValidatorsFromAssemblyContaining<RegisterDtoValidator>();

        #endregion Services

        var app = builder.Build();

        using (var scoped = app.Services.CreateScope())
        {
            var objectOfDateSeed = scoped.ServiceProvider.GetRequiredService<IDataSeeding>();
            await objectOfDateSeed.Seeding();
            if (app.Environment.IsDevelopment())
                await objectOfDateSeed.SeedingTestingTenant();
        }

        #region Pipelines

        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
            app.MapScalarApiReference();
        }

        app.UseHttpsRedirection();
        app.UseStaticFiles();
        app.UseMiddleware<GlobalExceptionMiddleware>();
        app.UseMiddleware<TenantResolutionMiddleware>();
        app.UseAuthentication();
        app.UseAuthorization();

        app.MapControllers();

        #endregion Pipelines

        app.Run();
    }
}