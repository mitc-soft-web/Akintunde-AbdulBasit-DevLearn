using System;
using System.Collections.Concurrent;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public class InMemoryTempQuizStore : ITempQuizStore
    {
        private class Entry
        {
            public int[] QuizIds { get; set; } = Array.Empty<int>();
            public DateTime ExpiresAt { get; set; }
        }

        private readonly ConcurrentDictionary<string, Entry> _store = new();

        public Task SaveAsync(string token, IEnumerable<int> quizIds, TimeSpan ttl)
        {
            var entry = new Entry { QuizIds = quizIds.ToArray(), ExpiresAt = DateTime.UtcNow.Add(ttl) };
            _store[token] = entry;
            return Task.CompletedTask;
        }

        public Task<int[]?> GetAsync(string token)
        {
            if (_store.TryGetValue(token, out var entry))
            {
                if (entry.ExpiresAt > DateTime.UtcNow)
                    return Task.FromResult<int[]?>(entry.QuizIds);
                _store.TryRemove(token, out _);
            }
            return Task.FromResult<int[]?>(null);
        }

        public Task RemoveAsync(string token)
        {
            _store.TryRemove(token, out _);
            return Task.CompletedTask;
        }
    }
}
