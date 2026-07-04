using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class Quiz
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey("Lesson")]
        public int LessonId { get; set; }

        [Required] public string Question    { get; set; } = string.Empty;
        [Required] public string OptionA     { get; set; } = string.Empty;
        [Required] public string OptionB     { get; set; } = string.Empty;
        [Required] public string OptionC     { get; set; } = string.Empty;
        [Required] public string OptionD     { get; set; } = string.Empty;

        /// <summary>0 = A, 1 = B, 2 = C, 3 = D</summary>
        [Required] public int CorrectAnswer  { get; set; }

        public string Explanation { get; set; } = string.Empty;

        // Navigation
        public Lesson Lesson { get; set; } = null!;
        public ICollection<QuizResult> Results { get; set; } = new List<QuizResult>();
    }
}
