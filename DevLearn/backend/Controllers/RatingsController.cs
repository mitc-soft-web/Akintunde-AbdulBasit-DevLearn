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
    public class RatingsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public RatingsController(AppDbContext db) => _db = db;

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/ratings/lesson/5
        [HttpGet("lesson/{lessonId}")]
        public async Task<IActionResult> GetRating(int lessonId)
        {
            var myRating = await _db.LessonRatings
                .Where(r => r.UserId == UserId && r.LessonId == lessonId)
                .Select(r => r.Stars)
                .FirstOrDefaultAsync();

            var avgRating = await _db.LessonRatings
                .Where(r => r.LessonId == lessonId)
                .AverageAsync(r => (double?)r.Stars) ?? 0;

            var totalRatings = await _db.LessonRatings
                .CountAsync(r => r.LessonId == lessonId);

            return Ok(new
            {
                myRating,
                avgRating = Math.Round(avgRating, 1),
                totalRatings
            });
        }

        // POST: api/ratings
        [HttpPost]
        public async Task<IActionResult> RateLesson([FromBody] RateRequest dto)
        {
            if (dto.Stars < 1 || dto.Stars > 5)
                return BadRequest(new { message = "Stars must be between 1 and 5." });

            var existing = await _db.LessonRatings
                .FirstOrDefaultAsync(r => r.UserId == UserId && r.LessonId == dto.LessonId);

            if (existing != null)
            {
                existing.Stars = dto.Stars;
            }
            else
            {
                _db.LessonRatings.Add(new LessonRating
                {
                    UserId = UserId,
                    LessonId = dto.LessonId,
                    Stars = dto.Stars
                });
            }

            await _db.SaveChangesAsync();
            return Ok(new { message = "Rating saved!", dto.Stars });
        }
    }

    public class RateRequest
    {
        public int LessonId { get; set; }
        public int Stars { get; set; }
    }
}