using System;
using System.Threading;
using System.Threading.Channels;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public class BackgroundEmailQueue : IBackgroundEmailQueue
    {
        private readonly Channel<Func<IServiceProvider, CancellationToken, Task>> _queue;

        public BackgroundEmailQueue()
        {
            _queue = Channel.CreateUnbounded<Func<IServiceProvider, CancellationToken, Task>>();
        }

        public void QueueEmail(Func<IServiceProvider, CancellationToken, Task> workItem)
        {
            if (workItem == null) throw new ArgumentNullException(nameof(workItem));
            _queue.Writer.TryWrite(workItem);
        }

        public async ValueTask<Func<IServiceProvider, CancellationToken, Task>?> DequeueAsync(CancellationToken cancellationToken)
        {
            try
            {
                var item = await _queue.Reader.ReadAsync(cancellationToken);
                return item;
            }
            catch (OperationCanceledException)
            {
                return null;
            }
        }
    }
}
