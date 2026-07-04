using System.ComponentModel.DataAnnotations;

namespace DevLearn.Models
{
    public class Course
    {
        [Key] public int Id { get; set; }

        [Required, StringLength(200)] public string Title { get; set; } = string.Empty;
        [Required] public string Description { get; set; } = string.Empty;
        [Required, StringLength(50)] public string Tag { get; set; } = string.Empty;
        [Required, StringLength(50)] public string Level { get; set; } = string.Empty;
        public string Icon { get; set; } = "📚";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}