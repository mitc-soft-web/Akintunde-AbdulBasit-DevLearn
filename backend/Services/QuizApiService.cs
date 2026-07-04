using System.Text.Json;

namespace DevLearn.Services
{
    public interface IQuizApiService
    {
        Task<List<ExternalQuizQuestion>> FetchQuestionsAsync(string category, int limit = 5);
    }

    public class ExternalQuizQuestion
    {
        public string Question { get; set; } = string.Empty;
        public string OptionA { get; set; } = string.Empty;
        public string OptionB { get; set; } = string.Empty;
        public string OptionC { get; set; } = string.Empty;
        public string OptionD { get; set; } = string.Empty;
        public string CorrectAnswer { get; set; } = string.Empty;
    }

    public class QuizApiService : IQuizApiService
    {
        private readonly HttpClient _http;
        private readonly IConfiguration _config;

        public QuizApiService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _config = config;
        }

        public async Task<List<ExternalQuizQuestion>> FetchQuestionsAsync(string category, int limit = 5)
        {
            var apiKey = _config["QuizApi:ApiKey"];
            var baseUrl = _config["QuizApi:BaseUrl"];
            var url = $"{baseUrl}/questions?apiKey={apiKey}&category={category}&limit={limit}&difficulty=Easy";

            var response = await _http.GetAsync(url);
            if (!response.IsSuccessStatusCode)
                return new List<ExternalQuizQuestion>();

            var json = await response.Content.ReadAsStringAsync();
            var raw = JsonSerializer.Deserialize<List<JsonElement>>(json);

            if (raw is null) return new List<ExternalQuizQuestion>();

            var questions = new List<ExternalQuizQuestion>();
            foreach (var item in raw)
            {
                try
                {
                    var answers = item.GetProperty("answers");
                    var correct = item.GetProperty("correct_answers");

                    // Find which option is correct
                    string correctLetter = "A";
                    var letters = new[] { "a", "b", "c", "d" };
                    foreach (var letter in letters)
                    {
                        if (correct.TryGetProperty($"answer_{letter}_correct", out var val)
                            && val.GetString() == "true")
                        {
                            correctLetter = letter.ToUpper();
                            break;
                        }
                    }

                    questions.Add(new ExternalQuizQuestion
                    {
                        Question = item.GetProperty("question").GetString() ?? "",
                        OptionA = answers.TryGetProperty("answer_a", out var a) ? a.GetString() ?? "N/A" : "N/A",
                        OptionB = answers.TryGetProperty("answer_b", out var b) ? b.GetString() ?? "N/A" : "N/A",
                        OptionC = answers.TryGetProperty("answer_c", out var c) ? c.GetString() ?? "N/A" : "N/A",
                        OptionD = answers.TryGetProperty("answer_d", out var d) ? d.GetString() ?? "N/A" : "N/A",
                        CorrectAnswer = correctLetter
                    });
                }
                catch { /* skip malformed questions */ }
            }

            return questions;
        }
    }
}