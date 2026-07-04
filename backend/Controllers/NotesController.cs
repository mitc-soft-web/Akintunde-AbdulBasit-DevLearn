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
    public class NotesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public NotesController(AppDbContext db) => _db = db;

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // GET: api/notes/lesson/5
        [HttpGet("lesson/{lessonId}")]
        public async Task<IActionResult> GetNote(int lessonId)
        {
            var note = await _db.Notes
                .FirstOrDefaultAsync(n => n.UserId == UserId && n.LessonId == lessonId);
            return Ok(note);
        }

        // POST: api/notes
        [HttpPost]
        public async Task<IActionResult> SaveNote([FromBody] SaveNoteRequest dto)
        {
            var note = await _db.Notes
                .FirstOrDefaultAsync(n => n.UserId == UserId && n.LessonId == dto.LessonId);

            if (note is null)
            {
                note = new Note { UserId = UserId, LessonId = dto.LessonId, Content = dto.Content };
                _db.Notes.Add(note);
            }
            else
            {
                note.Content = dto.Content;
                note.UpdatedAt = DateTime.UtcNow;
            }

            await _db.SaveChangesAsync();
            return Ok(new { message = "Note saved!", note.Content });
        }

        // DELETE: api/notes/lesson/5
        [HttpDelete("lesson/{lessonId}")]
        public async Task<IActionResult> DeleteNote(int lessonId)
        {
            var note = await _db.Notes
                .FirstOrDefaultAsync(n => n.UserId == UserId && n.LessonId == lessonId);
            if (note is null) return NotFound();

            _db.Notes.Remove(note);
            await _db.SaveChangesAsync();
            return Ok(new { message = "Note deleted." });
        }
    }

    public class SaveNoteRequest
    {
        public int LessonId { get; set; }
        public string Content { get; set; } = string.Empty;
    }
}