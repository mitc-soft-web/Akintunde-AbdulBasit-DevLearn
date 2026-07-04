using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevLearn.Data;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeaderboardController : ControllerBase
    {
        private readonly AppDbContext _db;
        public LeaderboardController(AppDbContext db) => _db = db;

        // GET: api/leaderboard
        [HttpGet]
        public async Task<IActionResult> GetLeaderboard()
        {
            var users = await _db.Users
                .Select(u => new {
                    u.Id,
                    u.FullName,
                    u.ProfilePhoto,
                    LessonsCompleted = _db.Progress
                        .Count(p => p.UserId == u.Id && p.IsCompleted),
                    QuizzesPassed = _db.QuizResults
                        .Count(r => r.UserId == u.Id && r.Passed),
                    AvgScore = _db.QuizResults
                        .Where(r => r.UserId == u.Id)
                        .Any()
                        ? (int)_db.QuizResults
                            .Where(r => r.UserId == u.Id)
                            .Average(r => r.Percentage)
                        : 0,
                    TotalPoints = _db.Progress
                        .Count(p => p.UserId == u.Id && p.IsCompleted) * 10
                        + _db.QuizResults
                        .Count(r => r.UserId == u.Id && r.Passed) * 15
                })
                .OrderByDescending(u => u.TotalPoints)
                .Take(20)
                .ToListAsync();

            return Ok(users);
        }
    }
}