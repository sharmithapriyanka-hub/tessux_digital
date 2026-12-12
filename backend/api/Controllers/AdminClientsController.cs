using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/clients")]
[Authorize(Roles = "Admin,Staff")]
public class AdminClientsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly AuditService _audit;

    public AdminClientsController(ApplicationDbContext db, AuditService audit)
    {
        _db = db;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search, [FromQuery] string? status)
    {
        var query = _db.Clients.AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(c => c.CompanyName.ToLower().Contains(s) || c.ContactPerson.ToLower().Contains(s) || c.Industry.ToLower().Contains(s));
        }
        if (!string.IsNullOrWhiteSpace(status))
            query = query.Where(c => c.Status == status);

        return Ok(await query.OrderByDescending(c => c.CreatedAt).ToListAsync());
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ClientUpsertDto dto)
    {
        var entity = new Client
        {
            CompanyName = dto.CompanyName.Trim(),
            ContactPerson = dto.ContactPerson.Trim(),
            Email = dto.Email.Trim(),
            Phone = dto.Phone.Trim(),
            Industry = dto.Industry.Trim(),
            Website = dto.Website?.Trim(),
            Status = dto.Status.Trim(),
            Notes = dto.Notes?.Trim(),
            IsActive = dto.IsActive,
        };
        _db.Clients.Add(entity);
        await _db.SaveChangesAsync();
        await LogAudit("CreateClient", entity.Id.ToString(), entity.CompanyName);
        return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] ClientUpsertDto dto)
    {
        var entity = await _db.Clients.FindAsync(id);
        if (entity == null) return NotFound();

        entity.CompanyName = dto.CompanyName.Trim();
        entity.ContactPerson = dto.ContactPerson.Trim();
        entity.Email = dto.Email.Trim();
        entity.Phone = dto.Phone.Trim();
        entity.Industry = dto.Industry.Trim();
        entity.Website = dto.Website?.Trim();
        entity.Status = dto.Status.Trim();
        entity.Notes = dto.Notes?.Trim();
        entity.IsActive = dto.IsActive;

        await _db.SaveChangesAsync();
        await LogAudit("UpdateClient", entity.Id.ToString(), entity.CompanyName);
        return Ok(entity);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Clients.FindAsync(id);
        if (entity == null) return NotFound();
        var name = entity.CompanyName;
        _db.Clients.Remove(entity);
        await _db.SaveChangesAsync();
        await LogAudit("DeleteClient", id.ToString(), name);
        return NoContent();
    }

    private Task LogAudit(string action, string id, string details)
    {
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        return _audit.LogAsync(uid, email, action, "Client", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
