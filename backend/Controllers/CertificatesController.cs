using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using DevLearn.Data;
using DevLearn.Models;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CertificatesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public CertificatesController(AppDbContext db) => _db = db;

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/certificates
        [HttpGet]
        public async Task<IActionResult> GetMyCertificates()
        {
            var certs = await _db.Certificates
                .Where(c => c.UserId == UserId)
                .Include(c => c.User)
                .Select(c => new {
                    c.Id,
                    c.CourseName,
                    c.IssuedAt,
                    UserName = c.User.FullName
                })
                .ToListAsync();
            return Ok(certs);
        }

        // POST: api/certificates/issue
        [HttpPost("issue")]
        public async Task<IActionResult> IssueCertificate([FromBody] IssueCertRequest dto)
        {
            // Check if already issued
            var exists = await _db.Certificates
                .AnyAsync(c => c.UserId == UserId && c.CourseName == dto.CourseName);
            if (exists) return Ok(new { message = "Certificate already issued." });

            var cert = new Certificate
            {
                UserId = UserId,
                CourseName = dto.CourseName,
                IssuedAt = DateTime.UtcNow
            };
            _db.Certificates.Add(cert);
            await _db.SaveChangesAsync();

            return Ok(new { message = "Certificate issued!", cert.Id, cert.IssuedAt });
        }
    }

    public class IssueCertRequest
    {
        public string CourseName { get; set; } = string.Empty;
    }
}