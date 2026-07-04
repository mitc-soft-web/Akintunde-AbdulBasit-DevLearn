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
    public class BookmarksController : ControllerBase
    {
        private readonly AppDbContext _db;
        public BookmarksController(AppDbContext db) => _db = db;

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/bookmarks
        [HttpGet]
        public async Task<IActionResult> GetBookmarks()
        {
            var bookmarks = await _db.Bookmarks
                .Where(b => b.UserId == UserId)
                .Include(b => b.Lesson)
                .Select(b => new {
                    b.Id,
                    b.LessonId,
                    b.CreatedAt,
                    LessonTitle = b.Lesson.Title,
                    LessonCategory = b.Lesson.Category,
                    LessonDuration = b.Lesson.Duration
                })
                .ToListAsync();
            return Ok(bookmarks);
        }

        // POST: api/bookmarks/5
        [HttpPost("{lessonId}")]
        public async Task<IActionResult> AddBookmark(int lessonId)
        {
            var exists = await _db.Bookmarks
                .AnyAsync(b => b.UserId == UserId && b.LessonId == lessonId);
            if (exists) return Ok(new { message = "Already bookmarked." });

            _db.Bookmarks.Add(new Bookmark { UserId = UserId, LessonId = lessonId });
            await _db.SaveChangesAsync();
            return Ok(new { message = "Bookmarked!" });
        }

        // DELETE: api/bookmarks/5
        [HttpDelete("{lessonId}")]
        public async Task<IActionResult> RemoveBookmark(int lessonId)
        {
            var bookmark = await _db.Bookmarks
                .FirstOrDefaultAsync(b => b.UserId == UserId && b.LessonId == lessonId);
            if (bookmark is null) return NotFound();

            _db.Bookmarks.Remove(bookmark);
            await _db.SaveChangesAsync();
            return Ok(new { message = "Bookmark removed." });
        }
    }
}