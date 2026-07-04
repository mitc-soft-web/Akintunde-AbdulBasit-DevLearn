using System.ComponentModel.DataAnnotations;

namespace DevLearn.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required, StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, EmailAddress, StringLength(255)]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public bool IsAdmin { get; set; } = false;
        public string? ProfilePhoto { get; set; }
        public string? Bio { get; set; }
        public int TotalPoints { get; set; } = 0;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLoginAt { get; set; }

        // Navigation
        public ICollection<UserProgress> ProgressRecords { get; set; } = new List<UserProgress>();
        public ICollection<QuizResult> QuizResults { get; set; } = new List<QuizResult>();
        public ICollection<Comment> Comments { get; set; } = new List<Comment>();
        public ICollection<Note> Notes { get; set; } = new List<Note>();
        public ICollection<Bookmark> Bookmarks { get; set; } = new List<Bookmark>();
    }
}