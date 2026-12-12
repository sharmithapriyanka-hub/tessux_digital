using TessuxDigital.Api.Data;
using TessuxDigital.Api.Models;

namespace TessuxDigital.Api.Services;

public class AuditService
{
    private readonly ApplicationDbContext _db;

    public AuditService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task LogAsync(
        int? userId,
        string userEmail,
        string action,
        string entityName,
        string? entityId = null,
        string? details = null,
        string? ipAddress = null
    )
    {
        _db.AuditLogs.Add(new AuditLog
        {
            UserId = userId,
            UserEmail = userEmail,
            Action = action,
            EntityName = entityName,
            EntityId = entityId,
            Details = details,
            IpAddress = ipAddress,
            CreatedAt = DateTime.UtcNow,
        });
        await _db.SaveChangesAsync();
    }

    public async Task NotifyAsync(string title, string message, string category, int? relatedEntityId = null)
    {
        _db.Notifications.Add(new Notification
        {
            Title = title,
            Message = message,
            Category = category,
            IsRead = false,
            RelatedEntityId = relatedEntityId,
        });
        await _db.SaveChangesAsync();
    }
}
