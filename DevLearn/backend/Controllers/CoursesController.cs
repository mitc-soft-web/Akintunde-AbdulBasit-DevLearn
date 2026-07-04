using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevLearn.Data;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        private readonly AppDbContext _db;
        public CoursesController(AppDbContext db) => _db = db;

        // GET: api/courses
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var courses = await _db.Courses.ToListAsync();
            return Ok(courses);
        }

        // GET: api/courses/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var course = await _db.Courses.FindAsync(id);
            if (course is null) return NotFound();
            return Ok(course);
        }
    }
}