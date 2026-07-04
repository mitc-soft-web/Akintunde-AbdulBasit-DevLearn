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
    public class ProgressController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly DevLearn.Services.IEmailService _emailService;

        public ProgressController(AppDbContext db, DevLearn.Services.IEmailService emailService)
        {
            _db = db;
            _emailService = emailService;
        }

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/progress
        // Returns per-lesson progress AND an accurate overall completion percentage.
        // percentComplete = completedCount / totalLessons * 100 — single source of truth.
        [HttpGet]
        public async Task<IActionResult> GetMyProgress()
        {
            var progressList = await _db.Progress
                .Where(p => p.UserId == UserId)
                .Include(p => p.Lesson)
                .OrderBy(p => p.Lesson.OrderIndex)
                .ToListAsync();

            // Total lessons is authoritative — count every lesson in the DB.
            var totalLessons = await _db.Lessons.CountAsync();
            var completedCount = progressList.Count(p => p.IsCompleted);
            var startedCount = progressList.Count;
            var totalMinutes = progressList.Sum(p => p.DurationMinutes);

            // Accurate overall %: completed out of ALL lessons (not just started ones).
            var percentComplete = totalLessons > 0
                ? (int)Math.Round((double)completedCount / totalLessons * 100)
                : 0;

            // Per-category breakdown for richer dashboard/progress page display.
            var byCategory = progressList
                .Where(p => p.Lesson != null)
                .GroupBy(p => p.Lesson.Category ?? "Uncategorised")
                .Select(g => new
                {
                    Category = g.Key,
                    Completed = g.Count(p => p.IsCompleted),
                    Started = g.Count(),
                    TotalMinutes = g.Sum(p => p.DurationMinutes)
                })
                .OrderBy(g => g.Category)
                .ToList();

            return Ok(new
            {
                progress = progressList.Select(p => new {
                    p.LessonId,
                    LessonTitle = p.Lesson.Title,
                    LessonCategory = p.Lesson.Category,
                    p.IsCompleted,
                    p.StartedAt,
                    p.CompletedAt,
                    p.DurationMinutes
                }),
                totalLessons,
                completedCount,
                startedCount,
                percentComplete,   // authoritative — frontend uses this directly, no recalculation
                totalMinutes,
                byCategory
            });
        }

        // POST: api/progress/start/{lessonId}
        [HttpPost("start/{lessonId:int}")]
        public async Task<IActionResult> StartLesson(int lessonId)
        {
            if (!await _db.Lessons.AnyAsync(l => l.Id == lessonId))
                return NotFound(new { message = $"Lesson {lessonId} not found." });

            var existing = await _db.Progress
                .FirstOrDefaultAsync(p => p.UserId == UserId && p.LessonId == lessonId);

            if (existing is not null)
                return Ok(new { message = "Already started." });

            _db.Progress.Add(new UserProgress
            {
                UserId = UserId,
                LessonId = lessonId,
                StartedAt = DateTime.UtcNow
            });
            await _db.SaveChangesAsync();
            return Ok(new { message = "Lesson started." });
        }

        // PUT: api/progress/complete/{lessonId}?durationMinutes=12
        [HttpPut("complete/{lessonId:int}")]
        public async Task<IActionResult> CompleteLesson(int lessonId, [FromQuery] int durationMinutes = 0)
        {
            if (!await _db.Lessons.AnyAsync(l => l.Id == lessonId))
                return NotFound(new { message = $"Lesson {lessonId} not found." });

            var progress = await _db.Progress
                .FirstOrDefaultAsync(p => p.UserId == UserId && p.LessonId == lessonId);

            bool alreadyCompleted = progress?.IsCompleted ?? false;

            if (progress is null)
            {
                progress = new UserProgress
                {
                    UserId = UserId,
                    LessonId = lessonId,
                    StartedAt = DateTime.UtcNow
                };
                _db.Progress.Add(progress);
            }

            if (durationMinutes > 0)
                progress.DurationMinutes = durationMinutes;

            if (!alreadyCompleted)
            {
                progress.IsCompleted = true;
                progress.CompletedAt = DateTime.UtcNow;

                var user = await _db.Users.FindAsync(UserId);
                if (user != null)
                {
                    user.TotalPoints += 50;
                    var lesson = await _db.Lessons.FindAsync(lessonId);
                    var lessonTitle = lesson?.Title ?? "Lesson";
                    await _emailService.SendLessonCompletionEmailAsync(user.Email, user.FullName, lessonTitle);
                }
            }

            await _db.SaveChangesAsync();

            // Return updated aggregate so the frontend can refresh the progress bar immediately.
            var totalLessons = await _db.Lessons.CountAsync();
            var completedCount = await _db.Progress.CountAsync(p => p.UserId == UserId && p.IsCompleted);
            var percentComplete = totalLessons > 0
                ? (int)Math.Round((double)completedCount / totalLessons * 100)
                : 0;

            return Ok(new
            {
                message = "Lesson completed!",
                lessonId,
                durationMinutes,
                completedCount,
                totalLessons,
                percentComplete
            });
        }
    }
}
