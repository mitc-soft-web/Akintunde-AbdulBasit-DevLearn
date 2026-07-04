using Microsoft.EntityFrameworkCore;
using DevLearn.Models;

namespace DevLearn.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Lesson> Lessons { get; set; }
        public DbSet<Quiz> Quizzes { get; set; }
        public DbSet<UserProgress> Progress { get; set; }
        public DbSet<QuizResult> QuizResults { get; set; }
        public DbSet<Comment> Comments { get; set; }
        public DbSet<Note> Notes { get; set; }
        public DbSet<Bookmark> Bookmarks { get; set; }
        public DbSet<Certificate> Certificates { get; set; }
        public DbSet<PasswordReset> PasswordResets { get; set; }
        public DbSet<Course> Courses { get; set; }
        public DbSet<LessonRating> LessonRatings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Unique email
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // Unique bookmark per user+lesson
            modelBuilder.Entity<Bookmark>()
                .HasIndex(b => new { b.UserId, b.LessonId })
                .IsUnique();

            // Unique note per user+lesson
            modelBuilder.Entity<Note>()
                .HasIndex(n => new { n.UserId, n.LessonId })
                .IsUnique();

            // One rating per user per lesson
            modelBuilder.Entity<LessonRating>()
                .HasIndex(r => new { r.UserId, r.LessonId })
                .IsUnique();
        }
    }
}