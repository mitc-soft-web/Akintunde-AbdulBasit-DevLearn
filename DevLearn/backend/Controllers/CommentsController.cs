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
    public class CommentsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public CommentsController(AppDbContext db) => _db = db;

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/comments/lesson/5
        [HttpGet("lesson/{lessonId}")]
        public async Task<IActionResult> GetComments(int lessonId)
        {
            var comments = await _db.Comments
                .Where(c => c.LessonId == lessonId)
                .Include(c => c.User)
                .OrderByDescending(c => c.CreatedAt)
                .Select(c => new {
                    c.Id,
                    c.Content,
                    c.CreatedAt,
                    Author = c.User.FullName,
                    Avatar = c.User.ProfilePhoto
                })
                .ToListAsync();

            return Ok(comments);
        }

        // POST: api/comments
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> AddComment([FromBody] AddCommentRequest dto)
        {
            var comment = new Comment
            {
                UserId = UserId,
                LessonId = dto.LessonId,
                Content = dto.Content,
                CreatedAt = DateTime.UtcNow
            };
            _db.Comments.Add(comment);
            await _db.SaveChangesAsync();
            return Ok(new { message = "Comment added!", comment.Id });
        }

        // DELETE: api/comments/5
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> DeleteComment(int id)
        {
            var comment = await _db.Comments.FindAsync(id);
            if (comment is null) return NotFound();
            if (comment.UserId != UserId) return Forbid();

            _db.Comments.Remove(comment);
            await _db.SaveChangesAsync();
            return Ok(new { message = "Comment deleted." });
        }
    }

    public class AddCommentRequest
    {
        public int LessonId { get; set; }
        public string Content { get; set; } = string.Empty;
    }
}