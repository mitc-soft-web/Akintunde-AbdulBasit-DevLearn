using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace DevLearn.Services
{
    public interface IEmailService
    {
        Task SendWelcomeEmailAsync(string toEmail, string fullName);
        Task SendPasswordResetEmailAsync(string toEmail, string fullName, string resetToken);
        Task SendQuizCertificateEmailAsync(string toEmail, string fullName, string lessonTitle, int score);
        Task SendLessonCompletionEmailAsync(string toEmail, string fullName, string lessonTitle);
        Task SendAdminNotificationAsync(string subject, string body);
    }

    public class EmailService : IEmailService
    {
        private readonly IConfiguration _config;
        private readonly IBackgroundEmailQueue _queue;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IConfiguration config, IBackgroundEmailQueue queue, ILogger<EmailService> logger)
        {
            _config = config;
            _queue = queue;
            _logger = logger;
        }

        private async Task SendAsyncInternal(string toEmail, string toName, string subject, string htmlBody)
        {
            var message = new MimeMessage();
            message.From.Add(new MailboxAddress(
                _config["Email:SenderName"] ?? "DevLearn",
                _config["Email:SenderEmail"] ?? ""
             ));
            message.To.Add(new MailboxAddress(toName, toEmail));
            message.Subject = subject;

            var bodyBuilder = new BodyBuilder { HtmlBody = htmlBody };
            message.Body = bodyBuilder.ToMessageBody();

            using var client = new SmtpClient();
            await client.ConnectAsync(
                _config["Email:SmtpHost"],
                int.Parse(_config["Email:SmtpPort"]!),
                SecureSocketOptions.StartTls
            );
            await client.AuthenticateAsync(
                _config["Email:SenderEmail"],
                _config["Email:AppPassword"]
            );
            await client.SendAsync(message);
            await client.DisconnectAsync(true);
        }

        private void EnqueueEmail(string toEmail, string toName, string subject, string htmlBody)
        {
            _queue.QueueEmail(async (sp, ct) =>
            {
                var logger = sp.GetService(typeof(ILogger<EmailService>)) as ILogger<EmailService>;
                int attempt = 0;
                while (!ct.IsCancellationRequested && attempt < 3)
                {
                    try
                    {
                        attempt++;
                        await SendAsyncInternal(toEmail, toName, subject, htmlBody);
                        logger?.LogInformation("Email sent to {Email} subject {Subject}", toEmail, subject);
                        return;
                    }
                    catch (Exception ex)
                    {
                        logger?.LogWarning(ex, "Failed to send email (attempt {Attempt}) to {Email}", attempt, toEmail);
                        await Task.Delay(TimeSpan.FromSeconds(2 * attempt), ct);
                    }
                }
                logger?.LogError("Giving up sending email to {Email} after {Attempts} attempts", toEmail, attempt);
            });
        }

        public async Task SendWelcomeEmailAsync(string toEmail, string fullName)
        {
            var html = $@"
            <div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;padding:20px;border-radius:12px;'>
              <div style='background:linear-gradient(135deg,#1e40af,#7c3aed);padding:30px;border-radius:12px;text-align:center;margin-bottom:24px;'>
                <h1 style='color:white;margin:0;font-size:28px;'>Welcome to DevLearn! 🎉</h1>
              </div>
              <div style='background:white;padding:24px;border-radius:12px;'>
                <h2 style='color:#1e293b;'>Hi {fullName},</h2>
                <p style='color:#475569;line-height:1.6;'>You've successfully joined <strong>DevLearn</strong> — your journey to becoming a better developer starts now!</p>
                <p style='color:#475569;line-height:1.6;'>Here's what you can do:</p>
                <ul style='color:#475569;line-height:1.8;'>
                  <li>📚 Complete lessons and earn XP</li>
                  <li>✅ Take quizzes to test your knowledge</li>
                  <li>🏆 Compete on the leaderboard</li>
                  <li>🎓 Earn certificates for completed courses</li>
                </ul>
                <div style='text-align:center;margin-top:24px;'>
                  <a href='http://localhost:3000/dashboard' style='background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;'>Start Learning →</a>
                </div>
              </div>
              <p style='color:#94a3b8;text-align:center;font-size:12px;margin-top:16px;'>DevLearn · Empowering developers one lesson at a time</p>
            </div>";

            EnqueueEmail(toEmail, fullName, "Welcome to DevLearn! 🎉", html);
            await Task.CompletedTask;
        }

        public async Task SendPasswordResetEmailAsync(string toEmail, string fullName, string resetToken)
        {
            var resetLink = $"http://localhost:3000/reset-password?token={resetToken}";
            var html = $@"
            <div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;padding:20px;border-radius:12px;'>
              <div style='background:linear-gradient(135deg,#dc2626,#9333ea);padding:30px;border-radius:12px;text-align:center;margin-bottom:24px;'>
                <h1 style='color:white;margin:0;font-size:24px;'>Password Reset Request 🔐</h1>
              </div>
              <div style='background:white;padding:24px;border-radius:12px;'>
                <h2 style='color:#1e293b;'>Hi {fullName},</h2>
                <p style='color:#475569;line-height:1.6;'>We received a request to reset your DevLearn password. Click the button below to create a new password:</p>
                <div style='text-align:center;margin:24px 0;'>
                  <a href='{resetLink}' style='background:linear-gradient(135deg,#dc2626,#9333ea);color:white;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;'>Reset My Password →</a>
                </div>
                <p style='color:#94a3b8;font-size:13px;'>This link expires in 1 hour. If you didn't request this, you can safely ignore this email.</p>
              </div>
            </div>";

            EnqueueEmail(toEmail, fullName, "Reset Your DevLearn Password 🔐", html);
            await Task.CompletedTask;
        }

        public async Task SendQuizCertificateEmailAsync(string toEmail, string fullName, string lessonTitle, int score)
        {
            var html = $@"
            <div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;padding:20px;border-radius:12px;'>
              <div style='background:linear-gradient(135deg,#059669,#0891b2);padding:30px;border-radius:12px;text-align:center;margin-bottom:24px;'>
                <div style='font-size:48px;'>🎓</div>
                <h1 style='color:white;margin:8px 0;font-size:24px;'>Quiz Completed!</h1>
              </div>
              <div style='background:white;padding:24px;border-radius:12px;text-align:center;'>
                <h2 style='color:#1e293b;'>Congratulations, {fullName}!</h2>
                <p style='color:#475569;'>You completed the quiz for:</p>
                <div style='background:#f1f5f9;border-radius:8px;padding:16px;margin:16px 0;border-left:4px solid #3b82f6;'>
                  <strong style='color:#1e293b;font-size:18px;'>{lessonTitle}</strong>
                </div>
                <div style='background:linear-gradient(135deg,#059669,#0891b2);color:white;border-radius:12px;padding:20px;margin:16px 0;'>
                  <div style='font-size:48px;font-weight:bold;'>{score}%</div>
                  <div style='font-size:14px;opacity:0.9;'>Your Score</div>
                </div>
                <p style='color:#475569;'>Keep up the great work and continue learning!</p>
                <a href='http://localhost:3000/lessons' style='background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;margin-top:8px;'>Continue Learning →</a>
              </div>
            </div>";

            EnqueueEmail(toEmail, fullName, $"🎓 Quiz Certificate — {lessonTitle}", html);
            await Task.CompletedTask;
        }

        public async Task SendLessonCompletionEmailAsync(string toEmail, string fullName, string lessonTitle)
        {
            var html = $@"
            <div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;padding:20px;border-radius:12px;'>
              <div style='background:linear-gradient(135deg,#059669,#0891b2);padding:30px;border-radius:12px;text-align:center;margin-bottom:24px;'>
                <div style='font-size:48px;'>✅</div>
                <h1 style='color:white;margin:8px 0;font-size:24px;'>Lesson Completed!</h1>
              </div>
              <div style='background:white;padding:24px;border-radius:12px;text-align:center;'>
                <h2 style='color:#1e293b;'>Nice work, {fullName}!</h2>
                <p style='color:#475569;'>You've completed the lesson:</p>
                <div style='background:#f1f5f9;border-radius:8px;padding:16px;margin:16px 0;border-left:4px solid #3b82f6;'>
                  <strong style='color:#1e293b;font-size:18px;'>{lessonTitle}</strong>
                </div>
                <p style='color:#475569;'>Keep going — complete more lessons to earn points and certificates.</p>
                <a href='http://localhost:3000/lessons' style='background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;margin-top:8px;'>Continue Learning →</a>
              </div>
            </div>";

            EnqueueEmail(toEmail, fullName, "✅ Lesson Completed — DevLearn", html);
            await Task.CompletedTask;
        }

        public async Task SendAdminNotificationAsync(string subject, string body)
        {
            var adminEmail = _config["Email:SenderEmail"]!;
            var html = $@"
            <div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#f8fafc;padding:20px;border-radius:12px;'>
              <div style='background:linear-gradient(135deg,#1e293b,#334155);padding:24px;border-radius:12px;margin-bottom:16px;'>
                <h2 style='color:white;margin:0;'>⚙️ DevLearn Admin Alert</h2>
              </div>
              <div style='background:white;padding:24px;border-radius:12px;'>
                <p style='color:#475569;line-height:1.6;white-space:pre-wrap;'>{body}</p>
              </div>
              <p style='color:#94a3b8;text-align:center;font-size:12px;margin-top:16px;'>DevLearn Admin System</p>
            </div>";

            EnqueueEmail(adminEmail, "Admin", subject, html);
            await Task.CompletedTask;
        }
    }
}