using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/enquiries")]
[Authorize(Roles = "Admin,Staff")]
public class AdminEnquiriesController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly AuditService _audit;

    public AdminEnquiriesController(ApplicationDbContext db, AuditService audit)
    {
        _db = db;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search, [FromQuery] string? status, [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        var query = _db.Enquiries.Include(e => e.AssignedToUser).AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(e =>
                e.FullName.ToLower().Contains(s) ||
                e.Email.ToLower().Contains(s) ||
                e.ServiceRequired.ToLower().Contains(s));
        }
        if (!string.IsNullOrWhiteSpace(status))
            query = query.Where(e => e.Status == status);

        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 100);
        var total = await query.CountAsync();
        var items = await query
            .OrderByDescending(e => e.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(e => new
            {
                e.Id,
                e.FullName,
                e.Email,
                e.Phone,
                e.ServiceRequired,
                e.ProjectBudget,
                e.Description,
                e.InquiryType,
                e.Status,
                e.SourcePage,
                e.Notes,
                e.AssignedToUserId,
                assignedToName = e.AssignedToUser != null ? e.AssignedToUser.FullName : null,
                e.CreatedAt,
                e.UpdatedAt,
            })
            .ToListAsync();

        return Ok(new { total, page, pageSize, items });
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] EnquiryUpdateDto dto)
    {
        var entity = await _db.Enquiries.FindAsync(id);
        if (entity == null) return NotFound();

        entity.Status = dto.Status.Trim();
        entity.Notes = dto.Notes?.Trim();
        entity.AssignedToUserId = dto.AssignedToUserId;
        await _db.SaveChangesAsync();

        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        await _audit.LogAsync(uid, email, "UpdateEnquiry", "Enquiry", id.ToString(), $"Status -> {entity.Status}", HttpContext.Connection.RemoteIpAddress?.ToString());

        return Ok(entity);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Enquiries.FindAsync(id);
        if (entity == null) return NotFound();
        _db.Enquiries.Remove(entity);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
