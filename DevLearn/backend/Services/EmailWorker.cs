using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public class EmailWorker : BackgroundService
    {
        private readonly IBackgroundEmailQueue _queue;
        private readonly IServiceProvider _services;
        private readonly ILogger<EmailWorker> _logger;

        public EmailWorker(IBackgroundEmailQueue queue, IServiceProvider services, ILogger<EmailWorker> logger)
        {
            _queue = queue;
            _services = services;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("EmailWorker started.");

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    var workItem = await _queue.DequeueAsync(stoppingToken);
                    if (workItem == null) continue;

                    try
                    {
                        await workItem(_services, stoppingToken);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogError(ex, "Error executing email work item.");
                    }
                }
                catch (OperationCanceledException) { }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Unexpected error in EmailWorker loop.");
                    await Task.Delay(TimeSpan.FromSeconds(5), stoppingToken);
                }
            }

            _logger.LogInformation("EmailWorker stopping.");
        }
    }
}
