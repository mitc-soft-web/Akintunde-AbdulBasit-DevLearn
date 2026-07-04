using System;
using System.Threading;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public interface IBackgroundEmailQueue
    {
        void QueueEmail(Func<IServiceProvider, CancellationToken, Task> workItem);
        ValueTask<Func<IServiceProvider, CancellationToken, Task>?> DequeueAsync(CancellationToken cancellationToken);
    }
}
