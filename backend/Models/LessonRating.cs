namespace DevLearn.Models
{
    public class LessonRating
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int LessonId { get; set; }
        public int Stars { get; set; } // 1-5
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public User User { get; set; } = null!;
        public Lesson Lesson { get; set; } = null!;
    }
}