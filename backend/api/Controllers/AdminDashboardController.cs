using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin")]
[Authorize(Roles = "Admin,Staff")]
public class AdminDashboardController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public AdminDashboardController(ApplicationDbContext db)
    {
        _db = db;
    }

    [HttpGet("dashboard/stats")]
    public async Task<IActionResult> GetStats()
    {
        var totalProjects = await _db.Projects.CountAsync();
        var publishedProjects = await _db.Projects.CountAsync(p => p.IsPublished);
        var totalServices = await _db.Services.CountAsync();
        var publishedServices = await _db.Services.CountAsync(s => s.IsPublished);
        var totalClients = await _db.Clients.CountAsync(c => c.IsActive);
        var totalEnquiries = await _db.Enquiries.CountAsync();
        var newEnquiries = await _db.Enquiries.CountAsync(e => e.Status == "New");
        var unreadMessages = await _db.ContactMessages.CountAsync(m => m.Status == "Unread");
        var publishedTestimonials = await _db.Testimonials.CountAsync(t => t.IsPublished);
        var mediaCount = await _db.MediaFiles.CountAsync();
        var unreadNotifications = await _db.Notifications.CountAsync(n => !n.IsRead);

        var recentEnquiries = await _db.Enquiries
            .OrderByDescending(e => e.CreatedAt)
            .Take(5)
            .Select(e => new
            {
                e.Id,
                e.FullName,
                e.Email,
                e.ServiceRequired,
                e.ProjectBudget,
                e.Status,
                e.CreatedAt,
            })
            .ToListAsync();

        return Ok(new
        {
            totalProjects,
            publishedProjects,
            totalServices,
            publishedServices,
            totalClients,
            totalEnquiries,
            newEnquiries,
            unreadMessages,
            publishedTestimonials,
            mediaCount,
            unreadNotifications,
            recentEnquiries,
        });
    }

    [HttpGet("analytics")]
    public async Task<IActionResult> GetAnalytics()
    {
        var enquiriesByStatus = await _db.Enquiries
            .GroupBy(e => e.Status)
            .Select(g => new { status = g.Key, count = g.Count() })
            .ToListAsync();

        var enquiriesByService = await _db.Enquiries
            .GroupBy(e => e.ServiceRequired)
            .Select(g => new { service = g.Key, count = g.Count() })
            .OrderByDescending(x => x.count)
            .Take(6)
            .ToListAsync();

        var projectsByCategory = await _db.Projects
            .GroupBy(p => p.Category)
            .Select(g => new { category = g.Key, count = g.Count() })
            .ToListAsync();

        var servicesByCategory = await _db.Services
            .GroupBy(s => s.Category)
            .Select(g => new { category = g.Key, count = g.Count() })
            .ToListAsync();

        var recentAudit = await _db.AuditLogs
            .OrderByDescending(a => a.CreatedAt)
            .Take(10)
            .Select(a => new
            {
                a.Id,
                a.UserEmail,
                a.Action,
                a.EntityName,
                a.EntityId,
                a.Details,
                a.CreatedAt,
            })
            .ToListAsync();

        return Ok(new
        {
            enquiriesByStatus,
            enquiriesByService,
            projectsByCategory,
            servicesByCategory,
            recentAudit,
        });
    }

    [HttpGet("notifications")]
    public async Task<IActionResult> GetNotifications([FromQuery] int limit = 20)
    {
        var items = await _db.Notifications
            .OrderByDescending(n => n.CreatedAt)
            .Take(Math.Clamp(limit, 1, 50))
            .ToListAsync();
        var unreadCount = await _db.Notifications.CountAsync(n => !n.IsRead);
        return Ok(new { unreadCount, items });
    }

    [HttpPut("notifications/{id:int}/read")]
    public async Task<IActionResult> MarkRead(int id)
    {
        var item = await _db.Notifications.FindAsync(id);
        if (item == null) return NotFound();
        item.IsRead = true;
        await _db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpPut("notifications/read-all")]
    public async Task<IActionResult> MarkAllRead()
    {
        var unread = await _db.Notifications.Where(n => !n.IsRead).ToListAsync();
        foreach (var n in unread) n.IsRead = true;
        await _db.SaveChangesAsync();
        return Ok(new { updated = unread.Count });
    }

    [HttpGet("audit-logs")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAuditLogs([FromQuery] int page = 1, [FromQuery] int pageSize = 25)
    {
        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 100);
        var total = await _db.AuditLogs.CountAsync();
        var items = await _db.AuditLogs
            .OrderByDescending(a => a.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();
        return Ok(new { total, page, pageSize, items });
    }
}
