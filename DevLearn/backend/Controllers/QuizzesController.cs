using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Text.Json;
using DevLearn.Data;
using DevLearn.DTOs;
using DevLearn.Models;
using DevLearn.Services;

namespace DevLearn.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuizzesController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IQuizApiService _quizApi;
        private readonly ITempQuizStore _tempStore;
        private readonly IEmailService _emailService;
        private readonly IConfiguration _config;

        public QuizzesController(
            AppDbContext db,
            IQuizApiService quizApi,
            ITempQuizStore tempStore,
            IEmailService emailService,
            IConfiguration config)
        {
            _db = db;
            _quizApi = quizApi;
            _tempStore = tempStore;
            _emailService = emailService;
            _config = config;
        }

        private int CurrentUserId =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        // ─────────────────────────────────────────────────────────────────
        // GET: api/quizzes/lesson/{lessonId}?limit=5
        //
        // Returns quiz questions that are dynamically generated from the
        // actual lesson content (title + content snippet + category).
        // This means every lesson gets its OWN unique set of questions —
        // no hardcoding, no shared pool.
        //
        // Strategy:
        //  1. Try to generate questions via AI using lesson content (Claude API).
        //  2. If AI generation fails, fall back to the external QuizAPI filtered
        //     by the lesson's category.
        //  3. If that also fails, return any DB-stored questions for the lesson.
        //
        // Correct answers are stored server-side in ITempQuizStore; the frontend
        // never receives them. A token is returned via the X-Quiz-Token header.
        // ─────────────────────────────────────────────────────────────────
        [HttpGet("lesson/{lessonId:int}")]
        public async Task<IActionResult> GetByLesson(
            int lessonId,
            [FromQuery] int limit = 5)
        {
            var lesson = await _db.Lessons.FindAsync(lessonId);
            if (lesson is null)
                return NotFound(new { message = $"Lesson {lessonId} not found." });

            // ── 1. Try AI-generated questions based on lesson content ──
            Console.WriteLine($"[QuizAI] Generating questions for lesson {lessonId}: '{lesson.Title}'");
            var (aiQuestions, aiCorrectIndices) = await TryGenerateAiQuestionsAsync(lesson, limit);
            Console.WriteLine($"[QuizAI] AI returned {aiQuestions.Count} questions");
            if (aiQuestions.Count > 0)
            {
                var token = await SaveTokenAsync(aiCorrectIndices);
                Response.Headers["X-Quiz-Token"] = token;
                return Ok(aiQuestions);
            }

            // ── 2. Fall back to external QuizAPI by category ──
            var category = !string.IsNullOrWhiteSpace(lesson.Category)
                ? lesson.Category
                : "Programming";

            Console.WriteLine($"[QuizAI] Trying external QuizAPI with category: {category}");
            var external = await _quizApi.FetchQuestionsAsync(category, limit);
            Console.WriteLine($"[QuizAI] External API returned {external.Count} questions");
            if (external.Count > 0)
            {
                var (mapped, correctIndices) = ShuffleAndMap(external, lessonId);
                var token = await SaveTokenAsync(correctIndices);
                Response.Headers["X-Quiz-Token"] = token;
                return Ok(mapped);
            }

            // Both AI and external API failed — return empty rather than stale seeded questions.
            Console.WriteLine($"[QuizAI] All sources failed for lesson {lessonId} — returning empty.");
            return Ok(new List<QuizSummaryDto>());
        }

        // ─────────────────────────────────────────────────────────────────
        // POST: api/quizzes/submit/dynamic
        // Grades a single dynamic question using the server-side token.
        // ─────────────────────────────────────────────────────────────────
        [HttpPost("submit/dynamic")]
        [Authorize]
        public async Task<IActionResult> SubmitDynamic([FromBody] DynamicSubmitRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var answers = await _tempStore.GetAsync(dto.Token);
            if (answers == null)
                return BadRequest(new { message = "Quiz session expired. Please reload the quiz." });

            if (dto.QuestionIndex < 0 || dto.QuestionIndex >= answers.Length)
                return BadRequest(new { message = "Invalid question index." });

            int correctIndex = answers[dto.QuestionIndex];
            bool correct = dto.SelectedAnswer == correctIndex;

            var result = new QuizResult
            {
                UserId = CurrentUserId,
                QuizId = 0,
                Score = correct ? 1 : 0,
                TotalQuestions = 1,
                Percentage = correct ? 100 : 0,
                Passed = correct,
                TakenAt = DateTime.UtcNow
            };
            _db.QuizResults.Add(result);

            if (correct)
            {
                var user = await _db.Users.FindAsync(CurrentUserId);
                if (user != null)
                {
                    user.TotalPoints += 10;
                    var lesson = await _db.Lessons.FindAsync(dto.LessonId);
                    var lessonTitle = lesson?.Title ?? "Unknown Lesson";
                    await _emailService.SendQuizCertificateEmailAsync(user.Email, user.FullName, lessonTitle, 100);
                }
            }

            await _db.SaveChangesAsync();

            return Ok(new SubmitAnswerResponse
            {
                IsCorrect = correct,
                CorrectAnswer = correctIndex,
                Explanation = string.Empty
            });
        }

        // ─────────────────────────────────────────────────────────────────
        // POST: api/quizzes/submit
        // Grades a DB-stored quiz question.
        // ─────────────────────────────────────────────────────────────────
        [HttpPost("submit")]
        [Authorize]
        public async Task<IActionResult> Submit([FromBody] SubmitAnswerRequest dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var quiz = await _db.Quizzes
                .Include(q => q.Lesson)
                .FirstOrDefaultAsync(q => q.Id == dto.QuizId);

            if (quiz is null)
                return NotFound(new { message = $"Quiz {dto.QuizId} not found." });

            bool correct = dto.SelectedAnswer == quiz.CorrectAnswer;

            _db.QuizResults.Add(new QuizResult
            {
                UserId = CurrentUserId,
                QuizId = dto.QuizId,
                Score = correct ? 1 : 0,
                TotalQuestions = 1,
                Percentage = correct ? 100 : 0,
                Passed = correct,
                TakenAt = DateTime.UtcNow
            });

            if (correct)
            {
                var user = await _db.Users.FindAsync(CurrentUserId);
                if (user != null)
                {
                    user.TotalPoints += 10;
                    var lessonTitle = quiz.Lesson?.Title ?? "Unknown Lesson";
                    await _emailService.SendQuizCertificateEmailAsync(user.Email, user.FullName, lessonTitle, 100);
                }
            }

            await _db.SaveChangesAsync();

            return Ok(new SubmitAnswerResponse
            {
                IsCorrect = correct,
                CorrectAnswer = quiz.CorrectAnswer,
                Explanation = quiz.Explanation
            });
        }

        // ─────────────────────────────────────────────────────────────────
        // GET: api/quizzes/results
        // ─────────────────────────────────────────────────────────────────
        [HttpGet("results")]
        [Authorize]
        public async Task<IActionResult> MyResults()
        {
            int userId = CurrentUserId;

            var resultsEntities = await _db.QuizResults
                .Where(r => r.UserId == userId)
                .Include(r => r.Quiz)
                    .ThenInclude(q => q.Lesson)
                .OrderByDescending(r => r.TakenAt)
                .ToListAsync();

            var results = resultsEntities.Select(r => new QuizResultDto
            {
                Id = r.Id,
                QuizId = r.QuizId,
                LessonId = r.Quiz != null ? r.Quiz.LessonId : 0,
                LessonTitle = r.Quiz != null ? (r.Quiz.Lesson?.Title ?? string.Empty) : string.Empty,
                Score = r.Score,
                TotalQuestions = r.TotalQuestions,
                Percentage = r.Percentage,
                Passed = r.Passed,
                TakenAt = r.TakenAt
            }).ToList();

            return Ok(results);
        }

        // ═════════════════════════════════════════════════════════════════
        // PRIVATE HELPERS
        // ═════════════════════════════════════════════════════════════════

        /// <summary>
        /// Calls the Anthropic Claude API to generate quiz questions directly from
        /// the lesson's own title, category, and content.  Each lesson therefore
        /// gets a unique, contextually accurate quiz — not a generic category pool.
        /// </summary>
        private async Task<(List<QuizSummaryDto> Questions, List<int> CorrectIndices)>
            TryGenerateAiQuestionsAsync(Lesson lesson, int limit)
        {
            var empty = (new List<QuizSummaryDto>(), new List<int>());

            try
            {
                var anthropicKey = _config["Anthropic:ApiKey"];
                Console.WriteLine($"[QuizAI] API key present: {!string.IsNullOrWhiteSpace(anthropicKey)}");
                if (string.IsNullOrWhiteSpace(anthropicKey))
                {
                    Console.WriteLine("[QuizAI] ERROR: Anthropic:ApiKey is missing from appsettings.json");
                    return empty;
                }
                Console.WriteLine($"[QuizAI] Calling Anthropic API for lesson: {lesson.Title}");

                // Trim content to avoid huge prompts (first 1 500 chars is plenty).
                var contentSnippet = lesson.Content?.Length > 1500
                    ? lesson.Content[..1500] + "…"
                    : lesson.Content ?? string.Empty;

                var prompt =
                    "You are a quiz generator for a developer education platform.\n\n" +
                    $"Lesson title    : {lesson.Title}\n" +
                    $"Lesson category : {lesson.Category}\n" +
                    "Lesson content  :\n" +
                    contentSnippet + "\n\n" +
                    $"Generate exactly {limit} multiple-choice quiz questions that test understanding " +
                    "of the concepts covered in this specific lesson. Each question must have exactly " +
                    "4 options (A, B, C, D) with exactly one correct answer.\n\n" +
                    "Respond with a JSON array and nothing else — no markdown, no preamble.\n" +
                    "Each element must follow this exact shape:\n" +
                    "{\n" +
                    "  \"question\": \"...\",\n" +
                    "  \"optionA\": \"...\",\n" +
                    "  \"optionB\": \"...\",\n" +
                    "  \"optionC\": \"...\",\n" +
                    "  \"optionD\": \"...\",\n" +
                    "  \"correctAnswer\": \"A\" | \"B\" | \"C\" | \"D\"\n" +
                    "}";

                var requestBody = JsonSerializer.Serialize(new
                {
                    model = "claude-sonnet-4-20250514",
                    max_tokens = 1500,
                    messages = new[]
                    {
                        new { role = "user", content = prompt }
                    }
                });

                using var http = new HttpClient();
                http.DefaultRequestHeaders.Add("x-api-key", anthropicKey);
                http.DefaultRequestHeaders.Add("anthropic-version", "2023-06-01");

                var response = await http.PostAsync(
                    "https://api.anthropic.com/v1/messages",
                    new StringContent(requestBody, Encoding.UTF8, "application/json"));

                if (!response.IsSuccessStatusCode)
                {
                    var errBody = await response.Content.ReadAsStringAsync();
                    Console.WriteLine($"[QuizAI] Anthropic API returned {(int)response.StatusCode}: {errBody}");
                    return empty;
                }

                var json = await response.Content.ReadAsStringAsync();
                Console.WriteLine($"[QuizAI] Anthropic response received, length={json.Length}");
                var root = JsonDocument.Parse(json).RootElement;
                var rawText = root
                    .GetProperty("content")[0]
                    .GetProperty("text")
                    .GetString() ?? string.Empty;

                // Strip any accidental markdown code fences.
                rawText = rawText.Trim();
                if (rawText.StartsWith("```")) rawText = rawText[(rawText.IndexOf('\n') + 1)..];
                if (rawText.EndsWith("```")) rawText = rawText[..rawText.LastIndexOf("```")];
                rawText = rawText.Trim();

                var aiItems = JsonSerializer.Deserialize<List<JsonElement>>(rawText);
                if (aiItems is null || aiItems.Count == 0) return empty;

                var questions = new List<QuizSummaryDto>();
                var correctIndices = new List<int>();

                foreach (var item in aiItems.Take(limit))
                {
                    string correctLetter = item.TryGetProperty("correctAnswer", out var ca)
                        ? (ca.GetString() ?? "A").Trim().ToUpper()
                        : "A";

                    int origCorrectIdx = correctLetter[0] - 'A';  // A=0, B=1, C=2, D=3
                    if (origCorrectIdx < 0 || origCorrectIdx > 3) origCorrectIdx = 0;

                    var options = new[]
                    {
                        GetStr(item, "optionA"),
                        GetStr(item, "optionB"),
                        GetStr(item, "optionC"),
                        GetStr(item, "optionD")
                    };

                    // Shuffle options so the correct answer isn't always in the same slot.
                    var pairs = options.Select((opt, i) => (opt, i)).ToList();
                    var rng = Random.Shared;
                    for (int i = pairs.Count - 1; i > 0; i--)
                    {
                        int j = rng.Next(i + 1);
                        var tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
                    }
                    int newCorrect = pairs.FindIndex(p => p.Item2 == origCorrectIdx);
                    correctIndices.Add(newCorrect >= 0 ? newCorrect : 0);

                    questions.Add(new QuizSummaryDto
                    {
                        Id = 0,   // 0 = dynamic (not from DB)
                        LessonId = lesson.Id,
                        Question = GetStr(item, "question"),
                        OptionA = pairs[0].opt,
                        OptionB = pairs[1].opt,
                        OptionC = pairs[2].opt,
                        OptionD = pairs[3].opt
                    });
                }

                Console.WriteLine($"[QuizAI] Successfully generated {questions.Count} questions for lesson {lesson.Id}");
                return (questions, correctIndices);
            }
            catch (Exception ex)
            {
                // Log the error so it's visible in the dotnet console output.
                Console.WriteLine($"[QuizAI] Failed to generate questions for lesson {lesson.Id}: {ex.Message}");
                return empty;
            }
        }

        private static string GetStr(JsonElement el, string key) =>
            el.TryGetProperty(key, out var v) ? (v.GetString() ?? string.Empty) : string.Empty;

        /// <summary>
        /// Shuffles options for each ExternalQuizQuestion so that the correct answer
        /// index varies between quiz attempts.
        /// </summary>
        private static (List<QuizSummaryDto> Mapped, List<int> CorrectIndices)
            ShuffleAndMap(List<ExternalQuizQuestion> external, int lessonId)
        {
            var mapped = new List<QuizSummaryDto>();
            var correctIndices = new List<int>();
            var rng = Random.Shared;

            foreach (var q in external)
            {
                var options = new[] { q.OptionA, q.OptionB, q.OptionC, q.OptionD };
                var pairs = options.Select((opt, i) => (opt, i)).ToList();

                for (int i = pairs.Count - 1; i > 0; i--)
                {
                    int j = rng.Next(i + 1);
                    var tmp = pairs[i]; pairs[i] = pairs[j]; pairs[j] = tmp;
                }

                int origCorrect = string.IsNullOrEmpty(q.CorrectAnswer)
                    ? 0
                    : Math.Clamp(q.CorrectAnswer.Trim().ToUpper()[0] - 'A', 0, 3);
                int newCorrect = pairs.FindIndex(p => p.Item2 == origCorrect);
                correctIndices.Add(newCorrect >= 0 ? newCorrect : 0);

                mapped.Add(new QuizSummaryDto
                {
                    Id = 0,
                    LessonId = lessonId,
                    Question = q.Question,
                    OptionA = pairs[0].opt,
                    OptionB = pairs[1].opt,
                    OptionC = pairs[2].opt,
                    OptionD = pairs[3].opt
                });
            }

            return (mapped, correctIndices);
        }

        private async Task<string> SaveTokenAsync(List<int> correctIndices)
        {
            var token = Guid.NewGuid().ToString("N");
            await _tempStore.SaveAsync(token, correctIndices.ToArray(), TimeSpan.FromMinutes(30));
            return token;
        }
    }
}