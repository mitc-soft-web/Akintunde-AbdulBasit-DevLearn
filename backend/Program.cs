using DevLearn.Data;
using DevLearn.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.Text;


var builder = WebApplication.CreateBuilder(args);

// Register background email queue and worker
builder.Services.AddSingleton<DevLearn.Services.IBackgroundEmailQueue, DevLearn.Services.BackgroundEmailQueue>();
builder.Services.AddHostedService<DevLearn.Services.EmailWorker>();
builder.Services.AddSingleton<DevLearn.Services.ITempQuizStore, DevLearn.Services.InMemoryTempQuizStore>();


// 1. Database
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(
        connectionString,
        ServerVersion.AutoDetect(connectionString)
    )
);
// 2. JWT Authentication
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is missing from appsettings.json");

builder.Services.AddSingleton<IEmailService, EmailService>();
builder.Services.AddHttpClient<IQuizApiService, QuizApiService>();

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer           = true,
            ValidateAudience         = true,
            ValidateLifetime         = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer              = builder.Configuration["Jwt:Issuer"],
            ValidAudience            = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey         = new SymmetricSecurityKey(
                                           Encoding.UTF8.GetBytes(jwtKey))
        };
    });

builder.Services.AddAuthorization();

// 3. CORS — allow React dev server
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
        policy.WithOrigins(
                "http://localhost:3000",
                "http://localhost:5173")
              .AllowAnyHeader()
              .WithExposedHeaders("X-Quiz-Token")
              .AllowAnyMethod());
});
// File upload support
builder.Services.AddControllers();
builder.WebHost.ConfigureKestrel(options => {
    options.Limits.MaxRequestBodySize = 10 * 1024 * 1024; // 10MB
});
// 4. Controllers
builder.Services.AddControllers();

// 5. Swagger with JWT support
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title       = "DevLearn API",
        Version     = "v1",
        Description = "ASP.NET Core Web API for the DevLearn React application"
    });
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name         = "Authorization",
        Type         = SecuritySchemeType.ApiKey,
        Scheme       = "Bearer",
        BearerFormat = "JWT",
        In           = ParameterLocation.Header,
        Description  = "Enter: Bearer {your JWT token}"
    });
    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "Bearer" }
            },
            Array.Empty<string>()
        }
    });
});

var app = builder.Build();

// Auto-apply migrations on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "DevLearn API v1");
        c.RoutePrefix = "swagger";
    });
}

// Seed lessons
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await LessonSeeder.SeedAsync(db);
}
// Seed quizzes
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await QuizSeeder.SeedAsync(db);
}

// Send test email on startup in development if configured
if (app.Environment.IsDevelopment())
{
    try
    {
        using var scope = app.Services.CreateScope();
        var config = scope.ServiceProvider.GetRequiredService<IConfiguration>();
        if (config.GetValue<bool>("Email:SendTestOnStartup"))
        {
            var emailService = scope.ServiceProvider.GetService<DevLearn.Services.IEmailService>();
            var recipient = config["Email:TestRecipient"] ?? config["Email:SenderEmail"];
                if (emailService != null && !string.IsNullOrEmpty(recipient))
                {
                    try
                    {
                        await emailService.SendAdminNotificationAsync("DevLearn Startup Test", "This is a startup test email from DevLearn.");
                    }
                    catch (Exception ex)
                    {
                        var logger = scope.ServiceProvider.GetService<ILoggerFactory>()?.CreateLogger("StartupEmail");
                        logger?.LogWarning(ex, "Failed to queue startup test email.");
                    }
                }
        }
    }
    catch { }
}

//app.UseHttpsRedirection();
app.UseCors("AllowReact");
// Serve uploaded files (profile photos)
app.UseStaticFiles();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
