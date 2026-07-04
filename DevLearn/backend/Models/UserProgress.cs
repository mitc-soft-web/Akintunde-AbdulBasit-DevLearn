using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class UserProgress
    {
        [Key]
        public int Id { get; set; }
        public int DurationMinutes { get; set; } = 0;

        [ForeignKey("User")]   public int UserId   { get; set; }
        [ForeignKey("Lesson")] public int LessonId { get; set; }

        public bool      IsCompleted { get; set; } = false;
        public DateTime  StartedAt   { get; set; } = DateTime.UtcNow;
        public DateTime? CompletedAt { get; set; }

        // Navigation
        public User   User   { get; set; } = null!;
        public Lesson Lesson { get; set; } = null!;
    }
}
