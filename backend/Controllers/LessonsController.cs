using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevLearn.Data;
using DevLearn.DTOs;
using DevLearn.Models;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LessonsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public LessonsController(AppDbContext db) => _db = db;

        // ────────────────────────────────────────────────────
        // GET: api/lessons
        // Returns a summary list ordered by OrderIndex
        // ────────────────────────────────────────────────────
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var lessons = await _db.Lessons
                .OrderBy(l => l.OrderIndex)
                .Select(l => new LessonSummaryDto
                {
                    Id         = l.Id,
                    Title      = l.Title,
                    Category   = l.Category,
                    Duration   = l.Duration,
                    OrderIndex = l.OrderIndex
                })
                .ToListAsync();

            return Ok(lessons);
        }

        // ────────────────────────────────────────────────────
        // GET: api/lessons/5
        // Returns full lesson detail including its quizzes
        // (correct answers stripped)
        // ────────────────────────────────────────────────────
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var lesson = await _db.Lessons
                .Include(l => l.Quizzes)
                .FirstOrDefaultAsync(l => l.Id == id);

            if (lesson is null)
                return NotFound(new { message = $"Lesson {id} not found." });

            var dto = new LessonDetailDto
            {
                Id          = lesson.Id,
                Title       = lesson.Title,
                Content     = lesson.Content,
                Category    = lesson.Category,
                Duration    = lesson.Duration,
                OrderIndex  = lesson.OrderIndex,
                CodeExample = lesson.CodeExample,
                Quizzes     = lesson.Quizzes.Select(q => new QuizSummaryDto
                {
                    Id       = q.Id,
                    LessonId = q.LessonId,
                    Question = q.Question,
                    OptionA  = q.OptionA,
                    OptionB  = q.OptionB,
                    OptionC  = q.OptionC,
                    OptionD  = q.OptionD
                }).ToList()
            };

            return Ok(dto);
        }

        // ────────────────────────────────────────────────────
        // POST: api/lessons   [Authorized]
        // ────────────────────────────────────────────────────
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Create([FromBody] CreateLessonRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var lesson = new Lesson
            {
                Title       = dto.Title,
                Content     = dto.Content,
                Category    = dto.Category,
                OrderIndex  = dto.OrderIndex,
                Duration    = dto.Duration,
                CodeExample = dto.CodeExample
            };

            _db.Lessons.Add(lesson);
            await _db.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = lesson.Id },
                new LessonSummaryDto { Id = lesson.Id, Title = lesson.Title,
                    Category = lesson.Category, Duration = lesson.Duration,
                    OrderIndex = lesson.OrderIndex });
        }

        // ────────────────────────────────────────────────────
        // PUT: api/lessons/5   [Authorized]
        // ────────────────────────────────────────────────────
        [HttpPut("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Update(int id, [FromBody] CreateLessonRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var lesson = await _db.Lessons.FindAsync(id);
            if (lesson is null) return NotFound(new { message = $"Lesson {id} not found." });

            lesson.Title       = dto.Title;
            lesson.Content     = dto.Content;
            lesson.Category    = dto.Category;
            lesson.OrderIndex  = dto.OrderIndex;
            lesson.Duration    = dto.Duration;
            lesson.CodeExample = dto.CodeExample;

            await _db.SaveChangesAsync();
            return Ok(new { message = "Lesson updated." });
        }

        // ────────────────────────────────────────────────────
        // DELETE: api/lessons/5   [Authorized]
        // ────────────────────────────────────────────────────
        [HttpDelete("{id:int}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var lesson = await _db.Lessons.FindAsync(id);
            if (lesson is null) return NotFound(new { message = $"Lesson {id} not found." });

            _db.Lessons.Remove(lesson);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
