namespace DevLearn.DTOs
{
    public class ProgressItemDto
    {
        public int      LessonId    { get; set; }
        public string   LessonTitle { get; set; } = string.Empty;
        public bool     IsCompleted { get; set; }
        public DateTime StartedAt   { get; set; }
        public DateTime? CompletedAt { get; set; }
    }

    public class ProgressSummaryDto
    {
        public List<ProgressItemDto> Progress        { get; set; } = new();
        public int                   TotalLessons    { get; set; }
        public int                   CompletedCount  { get; set; }
        public int                   PercentComplete { get; set; }
    }
}
