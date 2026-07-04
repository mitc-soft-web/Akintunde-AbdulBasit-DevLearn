using System.ComponentModel.DataAnnotations;

namespace DevLearn.Models
{
    public class Lesson
    {
        [Key]
        public int Id { get; set; }

        [Required, StringLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [StringLength(50)]
        public string Category { get; set; } = string.Empty;

        public int     OrderIndex  { get; set; }
        public string  Duration    { get; set; } = string.Empty;
        public string? CodeExample { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation
        public ICollection<Quiz>         Quizzes         { get; set; } = new List<Quiz>();
        public ICollection<UserProgress> ProgressRecords { get; set; } = new List<UserProgress>();
    }
}
