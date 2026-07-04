using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class Certificate
    {
        [Key] public int Id { get; set; }

        [ForeignKey("User")] public int UserId { get; set; }

        [Required] public string CourseName { get; set; } = string.Empty;
        public DateTime IssuedAt { get; set; } = DateTime.UtcNow;

        public User User { get; set; } = null!;
    }
}