using System.ComponentModel.DataAnnotations;

namespace DevLearn.DTOs
{
    // Question sent to the frontend — correct answer is NEVER included
    public class QuizSummaryDto
    {
        public int    Id       { get; set; }
        public int    LessonId { get; set; }
        public string Question { get; set; } = string.Empty;
        public string OptionA  { get; set; } = string.Empty;
        public string OptionB  { get; set; } = string.Empty;
        public string OptionC  { get; set; } = string.Empty;
        public string OptionD  { get; set; } = string.Empty;
    }

    public class SubmitAnswerRequest
    {
        [Required] public int QuizId         { get; set; }
        [Required] public int SelectedAnswer { get; set; }
    }

    public class SubmitAnswerResponse
    {
        public bool   IsCorrect     { get; set; }
        public int    CorrectAnswer { get; set; }
        public string Explanation   { get; set; } = string.Empty;
    }

    public class QuizResultDto
    {
        public int      Id             { get; set; }
        public int      QuizId         { get; set; }
        public int      LessonId       { get; set; }
        public string   LessonTitle    { get; set; } = string.Empty;
        public int      Score          { get; set; }
        public int      TotalQuestions { get; set; }
        public int      Percentage     { get; set; }
        public bool     Passed         { get; set; }
        public DateTime TakenAt        { get; set; }
    }
}
