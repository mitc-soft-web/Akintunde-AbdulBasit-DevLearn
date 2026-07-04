import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Code2, Copy, Check, FileCode, Database, Shield, Settings2, Server } from '../components/Icons.jsx'
import { useToast } from '../hooks/useToast.jsx'

/* ── All backend C# code sections ─────────────────────────── */
const SECTIONS = [
  {
    label: 'Models (C# Classes)', Icon: FileCode,
    files: [
      { name: 'User.cs', lang: 'csharp', code:
`using System.ComponentModel.DataAnnotations;

namespace DevLearn.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required, StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string PasswordHash { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLoginAt { get; set; }

        // Navigation properties
        public ICollection<Progress>   ProgressRecords { get; set; } = new List<Progress>();
        public ICollection<QuizResult> QuizResults     { get; set; } = new List<QuizResult>();
    }
}` },
      { name: 'Lesson.cs', lang: 'csharp', code:
`using System.ComponentModel.DataAnnotations;

namespace DevLearn.Models
{
    public class Lesson
    {
        [Key]
        public int Id { get; set; }

        [Required, StringLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [StringLength(50)]
        public string Category { get; set; } = string.Empty;

        public int    OrderIndex { get; set; }
        public string Duration   { get; set; } = string.Empty;
        public string? CodeExample { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<Quiz>     Quizzes         { get; set; } = new List<Quiz>();
        public ICollection<Progress> ProgressRecords { get; set; } = new List<Progress>();
    }
}` },
      { name: 'Quiz.cs', lang: 'csharp', code:
`using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class Quiz
    {
        [Key] public int Id { get; set; }

        [ForeignKey("Lesson")]
        public int LessonId { get; set; }

        [Required] public string Question { get; set; } = string.Empty;
        [Required] public string OptionA  { get; set; } = string.Empty;
        [Required] public string OptionB  { get; set; } = string.Empty;
        [Required] public string OptionC  { get; set; } = string.Empty;
        [Required] public string OptionD  { get; set; } = string.Empty;

        [Required] public int CorrectAnswer { get; set; }  // 0=A 1=B 2=C 3=D
        public string Explanation { get; set; } = string.Empty;

        public Lesson Lesson { get; set; } = null!;
    }
}` },
      { name: 'Progress.cs', lang: 'csharp', code:
`using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class Progress
    {
        [Key] public int Id { get; set; }

        [ForeignKey("User")]   public int UserId   { get; set; }
        [ForeignKey("Lesson")] public int LessonId { get; set; }

        public bool IsCompleted { get; set; } = false;
        public DateTime  StartedAt   { get; set; } = DateTime.UtcNow;
        public DateTime? CompletedAt { get; set; }

        public User   User   { get; set; } = null!;
        public Lesson Lesson { get; set; } = null!;
    }
}` },
      { name: 'QuizResult.cs', lang: 'csharp', code:
`using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DevLearn.Models
{
    public class QuizResult
    {
        [Key] public int Id { get; set; }

        [ForeignKey("User")] public int UserId { get; set; }
        [ForeignKey("Quiz")] public int QuizId { get; set; }

        public int  Score          { get; set; }
        public int  TotalQuestions { get; set; }
        public int  Percentage     { get; set; }
        public bool Passed         { get; set; }
        public DateTime TakenAt   { get; set; } = DateTime.UtcNow;

        public User User { get; set; } = null!;
        public Quiz Quiz { get; set; } = null!;
    }
}` },
    ],
  },
  {
    label: 'Database Context', Icon: Database,
    files: [
      { name: 'AppDbContext.cs', lang: 'csharp', code:
`using Microsoft.EntityFrameworkCore;
using DevLearn.Models;

namespace DevLearn.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User>       Users       { get; set; }
        public DbSet<Lesson>     Lessons     { get; set; }
        public DbSet<Quiz>       Quizzes     { get; set; }
        public DbSet<Progress>   Progress    { get; set; }
        public DbSet<QuizResult> QuizResults { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Unique email
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email).IsUnique();

            // Seed lessons
            modelBuilder.Entity<Lesson>().HasData(
                new Lesson { Id=1, Title="Introduction to Components", Category="Basics",       OrderIndex=1, Duration="15 min", Content="Components are the building blocks of any React application." },
                new Lesson { Id=2, Title="Understanding State",         Category="Basics",       OrderIndex=2, Duration="20 min", Content="State is data that changes over time." },
                new Lesson { Id=3, Title="Working with Props",          Category="Basics",       OrderIndex=3, Duration="18 min", Content="Props allow you to pass data from parent to child components." },
                new Lesson { Id=4, Title="Event Handling",              Category="Intermediate", OrderIndex=4, Duration="22 min", Content="Events let your app respond to user actions." },
                new Lesson { Id=5, Title="React Hooks Deep Dive",       Category="Intermediate", OrderIndex=5, Duration="30 min", Content="Hooks let you use state and lifecycle in function components." },
                new Lesson { Id=6, Title="Styling Components",          Category="Basics",       OrderIndex=6, Duration="15 min", Content="Plain CSS, inline styles, and CSS modules." },
                new Lesson { Id=7, Title="React Router",                Category="Intermediate", OrderIndex=7, Duration="25 min", Content="Client-side navigation for single-page apps." },
                new Lesson { Id=8, Title="Forms & Validation",          Category="Advanced",     OrderIndex=8, Duration="28 min", Content="Build forms with controlled components and validation." }
            );

            // Seed quizzes
            modelBuilder.Entity<Quiz>().HasData(
                new Quiz { Id=1, LessonId=1, Question="What are components?",          OptionA="Database tables", OptionB="Reusable UI blocks",  OptionC="CSS files",     OptionD="API endpoints", CorrectAnswer=1, Explanation="Components are reusable UI building blocks." },
                new Quiz { Id=2, LessonId=2, Question="What hook adds state?",         OptionA="useRef",          OptionB="useEffect",           OptionC="useState",      OptionD="useContext",    CorrectAnswer=2, Explanation="useState adds state to function components." },
                new Quiz { Id=3, LessonId=3, Question="Can children modify props?",    OptionA="Yes",             OptionB="No, read-only",       OptionC="Sometimes",     OptionD="Only classes",  CorrectAnswer=1, Explanation="Props are always read-only." },
                new Quiz { Id=4, LessonId=4, Question="React event naming?",           OptionA="lowercase",       OptionB="camelCase",           OptionC="UPPERCASE",     OptionD="snake_case",    CorrectAnswer=1, Explanation="React uses camelCase events." }
            );
        }
    }
}` },
    ],
  },
  {
    label: 'Controllers (API)', Icon: Server,
    files: [
      { name: 'AuthController.cs', lang: 'csharp', code:
`using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using DevLearn.Data;
using DevLearn.Models;

namespace DevLearn.Controllers
{
    [ApiController, Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext   _db;
        private readonly IConfiguration _cfg;
        public AuthController(AppDbContext db, IConfiguration cfg) { _db = db; _cfg = cfg; }

        // POST: api/auth/register
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            if (await _db.Users.AnyAsync(u => u.Email == dto.Email))
                return BadRequest(new { message = "Email already registered" });

            var user = new User {
                FullName     = dto.FullName,
                Email        = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
            };
            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new { message = "Registration successful", token = GenerateToken(user), user = new { user.Id, user.FullName, user.Email } });
        }

        // POST: api/auth/login
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                return Unauthorized(new { message = "Invalid email or password" });

            user.LastLoginAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(new { message = "Login successful", token = GenerateToken(user), user = new { user.Id, user.FullName, user.Email } });
        }

        private string GenerateToken(User user)
        {
            var key   = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_cfg["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: _cfg["Jwt:Issuer"], audience: _cfg["Jwt:Audience"],
                claims: new[] {
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim(ClaimTypes.Email, user.Email),
                    new Claim(ClaimTypes.Name,  user.FullName)
                },
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds
            );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }

    public record RegisterDto(string FullName, string Email, string Password);
    public record LoginDto(string Email, string Password);
}` },
      { name: 'LessonsController.cs', lang: 'csharp', code:
`using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DevLearn.Data;
using DevLearn.Models;

namespace DevLearn.Controllers
{
    [ApiController, Route("api/[controller]")]
    public class LessonsController : ControllerBase
    {
        private readonly AppDbContext _db;
        public LessonsController(AppDbContext db) { _db = db; }

        // GET: api/lessons
        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _db.Lessons.OrderBy(l => l.OrderIndex)
                .Select(l => new { l.Id, l.Title, l.Category, l.Duration, l.OrderIndex })
                .ToListAsync());

        // GET: api/lessons/5
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var lesson = await _db.Lessons.Include(l => l.Quizzes).FirstOrDefaultAsync(l => l.Id == id);
            return lesson is null ? NotFound(new { message = "Lesson not found" }) : Ok(lesson);
        }

        // POST: api/lessons
        [HttpPost, Authorize]
        public async Task<IActionResult> Create([FromBody] Lesson lesson)
        {
            _db.Lessons.Add(lesson);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = lesson.Id }, lesson);
        }

        // PUT: api/lessons/5
        [HttpPut("{id}"), Authorize]
        public async Task<IActionResult> Update(int id, [FromBody] Lesson updated)
        {
            var l = await _db.Lessons.FindAsync(id);
            if (l is null) return NotFound();
            l.Title = updated.Title; l.Content = updated.Content;
            l.Category = updated.Category; l.Duration = updated.Duration;
            await _db.SaveChangesAsync();
            return Ok(l);
        }

        // DELETE: api/lessons/5
        [HttpDelete("{id}"), Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var l = await _db.Lessons.FindAsync(id);
            if (l is null) return NotFound();
            _db.Lessons.Remove(l);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}` },
      { name: 'ProgressController.cs', lang: 'csharp', code:
`using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using DevLearn.Data;
using DevLearn.Models;

namespace DevLearn.Controllers
{
    [ApiController, Route("api/[controller]"), Authorize]
    public class ProgressController : ControllerBase
    {
        private readonly AppDbContext _db;
        public ProgressController(AppDbContext db) { _db = db; }

        int UserId => int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        // GET: api/progress
        [HttpGet]
        public async Task<IActionResult> GetMyProgress()
        {
            var progress = await _db.Progress
                .Where(p => p.UserId == UserId).Include(p => p.Lesson)
                .OrderBy(p => p.Lesson.OrderIndex)
                .Select(p => new { p.LessonId, LessonTitle = p.Lesson.Title, p.IsCompleted, p.StartedAt, p.CompletedAt })
                .ToListAsync();
            var total = await _db.Lessons.CountAsync();
            return Ok(new { progress, totalLessons = total,
                completedCount  = progress.Count(p => p.IsCompleted),
                percentComplete = total > 0 ? progress.Count(p => p.IsCompleted) * 100 / total : 0 });
        }

        // POST: api/progress/start/5
        [HttpPost("start/{lessonId}")]
        public async Task<IActionResult> Start(int lessonId)
        {
            var existing = await _db.Progress.FirstOrDefaultAsync(p => p.UserId == UserId && p.LessonId == lessonId);
            if (existing != null) return Ok(new { message = "Already started", progress = existing });
            var p = new Progress { UserId = UserId, LessonId = lessonId };
            _db.Progress.Add(p); await _db.SaveChangesAsync();
            return Ok(new { message = "Lesson started", progress = p });
        }

        // PUT: api/progress/complete/5
        [HttpPut("complete/{lessonId}")]
        public async Task<IActionResult> Complete(int lessonId)
        {
            var p = await _db.Progress.FirstOrDefaultAsync(p => p.UserId == UserId && p.LessonId == lessonId)
                    ?? new Progress { UserId = UserId, LessonId = lessonId };
            p.IsCompleted = true; p.CompletedAt = DateTime.UtcNow;
            if (p.Id == 0) _db.Progress.Add(p);
            await _db.SaveChangesAsync();
            return Ok(new { message = "Lesson completed!", progress = p });
        }
    }
}` },
    ],
  },
  {
    label: 'Configuration', Icon: Settings2,
    files: [
      { name: 'Program.cs', lang: 'csharp', code:
`using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using DevLearn.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Database
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. JWT Authentication
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(opt => opt.TokenValidationParameters = new TokenValidationParameters {
        ValidateIssuer = true, ValidateAudience = true,
        ValidateLifetime = true, ValidateIssuerSigningKey = true,
        ValidIssuer   = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
    });

// 3. CORS — allow React dev server
builder.Services.AddCors(opt => opt.AddPolicy("AllowReact", p =>
    p.WithOrigins("http://localhost:3000").AllowAnyHeader().AllowAnyMethod()));

// 4. Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }

app.UseHttpsRedirection();
app.UseCors("AllowReact");
app.UseAuthentication();   // must come before Authorization
app.UseAuthorization();
app.MapControllers();
app.Run();` },
      { name: 'appsettings.json', lang: 'json', code:
`{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=DevLearnDB;Trusted_Connection=true;TrustServerCertificate=true;"
  },
  "Jwt": {
    "Key":      "YourSuperSecretKeyThatIsAtLeast32Characters!",
    "Issuer":   "DevLearnAPI",
    "Audience": "DevLearnApp"
  },
  "Logging": {
    "LogLevel": { "Default": "Information", "Microsoft.AspNetCore": "Warning" }
  },
  "AllowedHosts": "*"
}` },
      { name: 'DevLearn.csproj', lang: 'xml', code:
`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
  </PropertyGroup>
  <ItemGroup>
    <!-- EF Core for SQL Server -->
    <PackageReference Include="Microsoft.EntityFrameworkCore.SqlServer" Version="8.0.0" />
    <PackageReference Include="Microsoft.EntityFrameworkCore.Tools"     Version="8.0.0" />
    <!-- JWT Auth -->
    <PackageReference Include="Microsoft.AspNetCore.Authentication.JwtBearer" Version="8.0.0" />
    <!-- Password hashing -->
    <PackageReference Include="BCrypt.Net-Next" Version="4.0.3" />
    <!-- Swagger -->
    <PackageReference Include="Swashbuckle.AspNetCore" Version="6.5.0" />
  </ItemGroup>
</Project>` },
    ],
  },
  {
    label: 'SQL Schema', Icon: Database,
    files: [
      { name: 'CreateDatabase.sql', lang: 'sql', code:
`-- ============================================================
-- DevLearn Database Schema — SQL Server
-- Run in SQL Server Management Studio (SSMS)
-- ============================================================

CREATE DATABASE DevLearnDB;
GO
USE DevLearnDB;
GO

CREATE TABLE Users (
    Id           INT PRIMARY KEY IDENTITY(1,1),
    FullName     NVARCHAR(100) NOT NULL,
    Email        NVARCHAR(255) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    CreatedAt    DATETIME2 DEFAULT GETUTCDATE(),
    LastLoginAt  DATETIME2 NULL
);

CREATE TABLE Lessons (
    Id          INT PRIMARY KEY IDENTITY(1,1),
    Title       NVARCHAR(200)  NOT NULL,
    Content     NVARCHAR(MAX)  NOT NULL,
    Category    NVARCHAR(50)   NOT NULL,
    OrderIndex  INT NOT NULL,
    Duration    NVARCHAR(10),
    CodeExample NVARCHAR(MAX)  NULL,
    CreatedAt   DATETIME2 DEFAULT GETUTCDATE()
);

CREATE TABLE Quizzes (
    Id            INT PRIMARY KEY IDENTITY(1,1),
    LessonId      INT NOT NULL FOREIGN KEY REFERENCES Lessons(Id) ON DELETE CASCADE,
    Question      NVARCHAR(500) NOT NULL,
    OptionA       NVARCHAR(200) NOT NULL,
    OptionB       NVARCHAR(200) NOT NULL,
    OptionC       NVARCHAR(200) NOT NULL,
    OptionD       NVARCHAR(200) NOT NULL,
    CorrectAnswer INT NOT NULL,
    Explanation   NVARCHAR(500)
);

CREATE TABLE Progress (
    Id          INT PRIMARY KEY IDENTITY(1,1),
    UserId      INT NOT NULL FOREIGN KEY REFERENCES Users(Id)   ON DELETE CASCADE,
    LessonId    INT NOT NULL FOREIGN KEY REFERENCES Lessons(Id) ON DELETE CASCADE,
    IsCompleted BIT DEFAULT 0,
    StartedAt   DATETIME2 DEFAULT GETUTCDATE(),
    CompletedAt DATETIME2 NULL
);

CREATE TABLE QuizResults (
    Id             INT PRIMARY KEY IDENTITY(1,1),
    UserId         INT NOT NULL FOREIGN KEY REFERENCES Users(Id)   ON DELETE CASCADE,
    QuizId         INT NOT NULL FOREIGN KEY REFERENCES Quizzes(Id) ON DELETE CASCADE,
    Score          INT NOT NULL,
    TotalQuestions INT NOT NULL,
    Percentage     INT NOT NULL,
    Passed         BIT NOT NULL,
    TakenAt        DATETIME2 DEFAULT GETUTCDATE()
);

-- Sample data
INSERT INTO Lessons (Title, Content, Category, OrderIndex, Duration) VALUES
('Introduction to Components','Components are the building blocks.','Basics',1,'15 min'),
('Understanding State','State is data that changes over time.','Basics',2,'20 min'),
('Working with Props','Props pass data between components.','Basics',3,'18 min'),
('Event Handling','Handle user interactions in React.','Intermediate',4,'22 min'),
('React Hooks Deep Dive','useEffect, useRef, useContext.','Intermediate',5,'30 min'),
('Styling Components','Plain CSS, inline, CSS modules.','Basics',6,'15 min'),
('React Router','Client-side navigation.','Intermediate',7,'25 min'),
('Forms & Validation','Controlled components & validation.','Advanced',8,'28 min');

PRINT 'Database created and seeded!';` },
    ],
  },
  {
    label: 'Frontend API Service', Icon: Shield,
    files: [
      { name: 'apiService.js', lang: 'javascript', code:
`// ============================================================
// apiService.js — connects React frontend to ASP.NET Core API
// Save as: src/services/apiService.js
// ============================================================

const API_BASE = 'https://localhost:5001/api';

async function call(endpoint, method = 'GET', body = null) {
    const token = localStorage.getItem('jwt_token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = 'Bearer ' + token;

    const opts = { method, headers };
    if (body) opts.body = JSON.stringify(body);

    const res = await fetch(API_BASE + endpoint, opts);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Request failed');
    }
    return res.json();
}

// Auth
export async function register(fullName, email, password) {
    const data = await call('/auth/register', 'POST', { fullName, email, password });
    localStorage.setItem('jwt_token', data.token);
    localStorage.setItem('devlearn_user', JSON.stringify(data.user));
    return data;
}
export async function login(email, password) {
    const data = await call('/auth/login', 'POST', { email, password });
    localStorage.setItem('jwt_token', data.token);
    localStorage.setItem('devlearn_user', JSON.stringify(data.user));
    return data;
}
export function logout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('devlearn_user');
    window.location.href = '/login';
}
export function getCurrentUser() {
    const u = localStorage.getItem('devlearn_user');
    return u ? JSON.parse(u) : null;
}
export function isLoggedIn() { return !!localStorage.getItem('jwt_token'); }

// Lessons
export function getAllLessons()  { return call('/lessons'); }
export function getLesson(id)   { return call('/lessons/' + id); }

// Quizzes
export function getQuizzesByLesson(id)               { return call('/quizzes/lesson/' + id); }
export function submitQuizAnswer(quizId, answer)     { return call('/quizzes/submit', 'POST', { quizId, selectedAnswer: answer }); }
export function getMyQuizResults()                   { return call('/quizzes/results'); }

// Progress
export function getMyProgress()    { return call('/progress'); }
export function startLesson(id)    { return call('/progress/start/'    + id, 'POST'); }
export function completeLesson(id) { return call('/progress/complete/' + id, 'PUT'); }` },
    ],
  },
]

export default function BackendCode() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [copied,    setCopied]    = useState(null)
  const { toast } = useToast()

  function handleCopy(code, name) {
    navigator.clipboard.writeText(code)
    setCopied(name)
    toast({ title: 'Copied!', description: `${name} copied to clipboard` })
    setTimeout(() => setCopied(null), 2200)
  }

  const section = SECTIONS[activeIdx]

  return (
    <div className="page">
      <header className="navbar">
        <div className="container">
          <div className="navbar-row">
            <Link to="/" className="navbar-brand" style={{ textDecoration: 'none' }}>
              <div className="brand-icon"><Code2 /></div>
              <span className="brand-name">DevLearn</span>
            </Link>
            <nav className="nav-links">
              <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container main-pad">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '.4rem' }}>
            📁 Complete Backend Code (C# ASP.NET Core)
          </h1>
          <p style={{ color: 'var(--muted-fg)' }}>
            Copy these files into your Visual Studio project. Each file goes into the matching folder.
          </p>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '2rem' }}>
          {SECTIONS.map(({ label, Icon }, i) => (
            <button key={label}
              className={`btn btn-sm ${activeIdx === i ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setActiveIdx(i)}
              style={{ display: 'flex', alignItems: 'center', gap: '.4rem' }}>
              <Icon /> {label}
            </button>
          ))}
        </div>

        {/* Files */}
        <div className="stack">
          {section.files.map(f => (
            <div key={f.name} className="code-file">
              <div className="code-file-head">
                <div className="code-file-name">
                  <FileCode /> {f.name}
                  <span className="lang-tag">{f.lang}</span>
                </div>
                <button className="btn btn-ghost btn-sm"
                  onClick={() => handleCopy(f.code, f.name)}
                  style={{ display: 'flex', alignItems: 'center', gap: '.35rem' }}>
                  {copied === f.name ? <><Check /> Copied</> : <><Copy /> Copy</>}
                </button>
              </div>
              <div className="code-file-body">
                <pre><code>{f.code}</code></pre>
              </div>
            </div>
          ))}
        </div>

        {/* Setup guide */}
        <div className="card card-pad" style={{ marginTop: '3rem' }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.2rem' }}>
            🚀 How to Set Up in Visual Studio
          </h2>
          <div className="stack">
            {[
              'Open Visual Studio → Create New Project → ASP.NET Core Web API',
              'Create folders: Models, Data, Controllers',
              'Copy each .cs file into the matching folder',
              'Install NuGet packages listed in DevLearn.csproj',
              'Update appsettings.json with your SQL Server connection string',
              'Run migrations: dotnet ef migrations add InitialCreate → dotnet ef database update',
              'Press F5 → open /swagger to test your API',
            ].map((step, i) => (
              <div key={i} className="setup-step">
                <span className="setup-num">{i + 1}.</span>
                <span style={{ fontSize: '.9rem' }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
