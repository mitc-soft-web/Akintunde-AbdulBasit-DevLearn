using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class QuizResult
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey("User")] public int UserId { get; set; }
        [ForeignKey("Quiz")] public int QuizId { get; set; }

        public int  Score          { get; set; }
        public int  TotalQuestions { get; set; }
        public int  Percentage     { get; set; }
        public bool Passed         { get; set; }

        public DateTime TakenAt { get; set; } = DateTime.UtcNow;

        // Navigation
        public User User { get; set; } = null!;
        public Quiz Quiz { get; set; } = null!;
    }
}
