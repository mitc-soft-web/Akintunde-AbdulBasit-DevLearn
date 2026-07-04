using System.ComponentModel.DataAnnotations;

namespace DevLearn.DTOs
{
    public class LessonSummaryDto
    {
        public int    Id         { get; set; }
        public string Title      { get; set; } = string.Empty;
        public string Category   { get; set; } = string.Empty;
        public string Duration   { get; set; } = string.Empty;
        public int    OrderIndex { get; set; }
    }

    public class LessonDetailDto
    {
        public int           Id          { get; set; }
        public string        Title       { get; set; } = string.Empty;
        public string        Content     { get; set; } = string.Empty;
        public string        Category    { get; set; } = string.Empty;
        public string        Duration    { get; set; } = string.Empty;
        public int           OrderIndex  { get; set; }
        public string?       CodeExample { get; set; }
        public List<QuizSummaryDto> Quizzes { get; set; } = new();
    }

    public class CreateLessonRequest
    {
        [Required, StringLength(200)] public string Title      { get; set; } = string.Empty;
        [Required]                    public string Content    { get; set; } = string.Empty;
        [Required, StringLength(50)]  public string Category   { get; set; } = string.Empty;
        [Required]                    public int    OrderIndex { get; set; }
        public string Duration    { get; set; } = string.Empty;
        public string? CodeExample { get; set; }
    }
}
