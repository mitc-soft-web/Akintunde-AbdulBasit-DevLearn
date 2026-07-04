using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using DevLearn.Data;
using DevLearn.DTOs;
using DevLearn.Models;
using DevLearn.Services;
using BCrypt.Net;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _config;
        private readonly IEmailService _emailService;

        public AuthController(AppDbContext db, IConfiguration config, IEmailService emailService)
        {
            _db = db;
            _config = config;
            _emailService = emailService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            if (await _db.Users.AnyAsync(u => u.Email == dto.Email.ToLower()))
                return Conflict(new { message = "An account with this email already exists." });

            var user = new User
            {
                FullName = dto.FullName.Trim(),
                Email = dto.Email.ToLower().Trim(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                CreatedAt = DateTime.UtcNow
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            // Enqueue welcome email (IEmailService will queue)
            await _emailService.SendWelcomeEmailAsync(user.Email, user.FullName);

            return Ok(new AuthResponse
            {
                Message = "Registration successful",
                Token = GenerateJwtToken(user),
                User = MapUser(user)
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var user = await _db.Users
                .FirstOrDefaultAsync(u => u.Email == dto.Email.ToLower());

            if (user is null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                return Unauthorized(new { message = "Invalid email or password." });

            user.LastLoginAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(new AuthResponse
            {
                Message = "Login successful",
                Token = GenerateJwtToken(user),
                User = MapUser(user)
            });
        }

        [HttpGet("me")]
        [Microsoft.AspNetCore.Authorization.Authorize]
        public async Task<IActionResult> Me()
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var user = await _db.Users.FindAsync(userId);
            if (user is null) return NotFound();
            return Ok(MapUser(user));
        }

        // POST: api/auth/forgot-password
        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == dto.Email.ToLower());

            // Always return the same message so attackers can't probe for emails
            if (user is null)
                return Ok(new { message = "If that email exists, a reset link has been sent." });

            var token = Guid.NewGuid().ToString("N");
            var reset = new PasswordReset
            {
                UserId = user.Id,
                Token = token,
                ExpiresAt = DateTime.UtcNow.AddHours(1)
            };
            _db.PasswordResets.Add(reset);
            await _db.SaveChangesAsync();

            await _emailService.SendPasswordResetEmailAsync(user.Email, user.FullName, token);

            return Ok(new { message = "If that email exists, a reset link has been sent." });
        }

        // POST: api/auth/reset-password
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var reset = await _db.PasswordResets
                .Include(r => r.User)
                .FirstOrDefaultAsync(r =>
                    r.Token == dto.Token &&
                    !r.Used &&
                    r.ExpiresAt > DateTime.UtcNow);

            if (reset is null)
                return BadRequest(new { message = "Invalid or expired reset token." });

            reset.User.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);
            reset.Used = true;
            await _db.SaveChangesAsync();

            return Ok(new { message = "Password reset successful. You can now log in." });
        }

        // ── Private helpers ───────────────────────────────────────

        private string GenerateJwtToken(User user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var expiry = DateTime.UtcNow.AddDays(
                double.TryParse(_config["Jwt:ExpiryDays"], out var d) ? d : 7);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email,          user.Email),
                new Claim(ClaimTypes.Name,           user.FullName)
            };

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: expiry,
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private static UserResponse MapUser(User user) => new UserResponse
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            IsAdmin = user.IsAdmin
        };
    }
}