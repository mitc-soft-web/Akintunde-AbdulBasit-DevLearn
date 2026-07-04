using System.ComponentModel.DataAnnotations;

namespace DevLearn.DTOs
{
    public class DynamicSubmitRequest
    {
        [Required] public string Token { get; set; } = string.Empty;
        [Required] public int QuestionIndex { get; set; }
        [Required] public int SelectedAnswer { get; set; }
        [Required] public int LessonId { get; set; }
    }
}
