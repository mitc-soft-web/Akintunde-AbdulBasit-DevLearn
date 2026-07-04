using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevLearn.Data;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _db;
        public AdminController(AppDbContext db) => _db = db;

        private bool IsAdmin
        {
            get
            {
                var claim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
                if (claim == null) return false;
                if (!int.TryParse(claim.Value, out int userId)) return false;
                var user = _db.Users.Find(userId);
                return user?.IsAdmin == true;
            }
        }
        // GET: api/admin/stats
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            if (!IsAdmin) return Forbid();

            var totalUsers = await _db.Users.CountAsync(u => !u.IsAdmin);
            var totalLessons = await _db.Lessons.CountAsync();
            var totalProgress = await _db.Progress.CountAsync(p => p.IsCompleted);
            var totalQuizzes = await _db.QuizResults.CountAsync();
            var totalXP = await _db.Users.Where(u => !u.IsAdmin).SumAsync(u => u.TotalPoints);

            return Ok(new
            {
                totalUsers,
                totalLessons,
                completedLessons = totalProgress,
                totalQuizzesTaken = totalQuizzes,
                totalXP
            });
        }

        // GET: api/admin/users
        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            if (!IsAdmin) return Forbid();

            var users = await _db.Users
                .Where(u => !u.IsAdmin)
                .Select(u => new {
                    u.Id,
                    u.FullName,
                    u.Email,
                    u.IsAdmin,
                    u.ProfilePhoto,
                    u.TotalPoints,
                    u.CreatedAt,
                    u.LastLoginAt,
                    LessonsCompleted = _db.Progress
                        .Count(p => p.UserId == u.Id && p.IsCompleted),
                    QuizzesPassed = _db.QuizResults
                        .Count(r => r.UserId == u.Id && r.Passed),
                    TotalQuizzesTaken = _db.QuizResults
                        .Count(r => r.UserId == u.Id),
                    AverageScore = _db.QuizResults
                        .Where(r => r.UserId == u.Id).Any()
                        ? (int)_db.QuizResults
                            .Where(r => r.UserId == u.Id)
                            .Average(r => r.Percentage)
                        : 0,
                    TotalMinutes = _db.Progress
                        .Where(p => p.UserId == u.Id)
                        .Sum(p => p.DurationMinutes)
                })
                .OrderByDescending(u => u.LessonsCompleted)
                .ThenByDescending(u => u.TotalPoints)
                .ToListAsync();

            return Ok(users);
        }
        // DELETE: api/admin/users/5
        [HttpDelete("users/{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            if (!IsAdmin) return Forbid();

            var user = await _db.Users.FindAsync(id);
            if (user is null) return NotFound();
            if (user.IsAdmin) return BadRequest(new { message = "Cannot delete an admin user." });

            _db.Users.Remove(user);
            await _db.SaveChangesAsync();
            return Ok(new { message = "User deleted." });
        }

        // PUT: api/admin/users/5/toggle-admin
        [HttpPut("users/{id}/toggle-admin")]
        public async Task<IActionResult> ToggleAdmin(int id)
        {
            if (!IsAdmin) return Forbid();

            var user = await _db.Users.FindAsync(id);
            if (user is null) return NotFound();

            user.IsAdmin = !user.IsAdmin;
            await _db.SaveChangesAsync();
            return Ok(new { message = $"Admin status set to {user.IsAdmin}", user.IsAdmin });
        }

        // GET: api/admin/leaderboard
        [HttpGet("leaderboard")]
        public async Task<IActionResult> GetLeaderboard()
        {
            var leaderboard = await _db.Users
                .Where(u => !u.IsAdmin)
                .Select(u => new {
                    u.Id,
                    u.FullName,
                    u.ProfilePhoto,
                    LessonsCompleted = _db.Progress
                        .Count(p => p.UserId == u.Id && p.IsCompleted),
                    QuizzesPassed = _db.QuizResults
                        .Count(r => r.UserId == u.Id && r.Passed),
                    AvgScore = _db.QuizResults
                        .Where(r => r.UserId == u.Id).Any()
                        ? (int)_db.QuizResults
                            .Where(r => r.UserId == u.Id)
                            .Average(r => r.Percentage)
                        : 0,
                    TotalPoints = u.TotalPoints
                })
                .Where(u => u.LessonsCompleted > 0 || u.TotalPoints > 0)
                .OrderByDescending(u => u.LessonsCompleted)
                .ThenByDescending(u => u.TotalPoints)
                .ThenByDescending(u => u.AvgScore)
                .Take(20)
                .ToListAsync();

            return Ok(leaderboard);
        }
    }
}