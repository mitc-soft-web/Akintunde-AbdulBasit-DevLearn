using System.Collections.Generic;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public interface ITempQuizStore
    {
        Task SaveAsync(string token, IEnumerable<int> quizIds, System.TimeSpan ttl);
        Task<int[]?> GetAsync(string token);
        Task RemoveAsync(string token);
    }
}
