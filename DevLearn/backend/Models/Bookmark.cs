using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class Bookmark
    {
        [Key] public int Id { get; set; }

        [ForeignKey("User")] public int UserId { get; set; }
        [ForeignKey("Lesson")] public int LessonId { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public User User { get; set; } = null!;
        public Lesson Lesson { get; set; } = null!;
    }
}