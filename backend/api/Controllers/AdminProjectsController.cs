using System.Security.Claims;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/projects")]
[Authorize(Roles = "Admin,Staff")]
public class AdminProjectsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;
    private readonly AuditService _audit;

    public AdminProjectsController(ApplicationDbContext db, PublicCacheService cache, AuditService audit)
    {
        _db = db;
        _cache = cache;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search, [FromQuery] string? category, [FromQuery] bool? published, [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        var query = _db.Projects.AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(p => p.Title.ToLower().Contains(s) || p.ClientFocus.ToLower().Contains(s));
        }
        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(p => p.Category == category);
        }
        if (published.HasValue)
        {
            query = query.Where(p => p.IsPublished == published.Value);
        }

        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 100);
        var total = await query.CountAsync();
        var items = await query
            .OrderBy(p => p.DisplayOrder)
            .ThenByDescending(p => p.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        var mapped = items.Select(p => new
        {
            p.Id,
            p.Title,
            p.Slug,
            p.Category,
            p.ClientFocus,
            p.ShortDescription,
            p.Summary,
            p.ImageUrl,
            p.LiveUrl,
            deliverables = JsonSerializer.Deserialize<List<string>>(p.DeliverablesJson) ?? new List<string>(),
            p.IsFeatured,
            p.IsPublished,
            p.DisplayOrder,
            p.CreatedAt,
            p.UpdatedAt,
        });

        return Ok(new { total, page, pageSize, items = mapped });
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ProjectUpsertDto dto)
    {
        var slug = GenerateSlug(string.IsNullOrWhiteSpace(dto.Slug) ? dto.Title : dto.Slug);
        if (await _db.Projects.AnyAsync(p => p.Slug == slug))
            slug = $"{slug}-{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";

        var entity = new Project
        {
            Title = dto.Title.Trim(),
            Slug = slug,
            Category = dto.Category.Trim(),
            ClientFocus = dto.ClientFocus.Trim(),
            ShortDescription = dto.ShortDescription.Trim(),
            Summary = dto.Summary.Trim(),
            ImageUrl = dto.ImageUrl.Trim(),
            LiveUrl = dto.LiveUrl.Trim(),
            DeliverablesJson = JsonSerializer.Serialize(dto.Deliverables ?? new List<string>()),
            IsFeatured = dto.IsFeatured,
            IsPublished = dto.IsPublished,
            DisplayOrder = dto.DisplayOrder,
        };

        _db.Projects.Add(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ProjectsKey);
        await LogAudit("CreateProject", entity.Id.ToString(), entity.Title);

        return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] ProjectUpsertDto dto)
    {
        var entity = await _db.Projects.FindAsync(id);
        if (entity == null) return NotFound();

        entity.Title = dto.Title.Trim();
        if (!string.IsNullOrWhiteSpace(dto.Slug))
        {
            var nextSlug = GenerateSlug(dto.Slug);
            if (nextSlug != entity.Slug && !await _db.Projects.AnyAsync(p => p.Slug == nextSlug && p.Id != id))
                entity.Slug = nextSlug;
        }
        entity.Category = dto.Category.Trim();
        entity.ClientFocus = dto.ClientFocus.Trim();
        entity.ShortDescription = dto.ShortDescription.Trim();
        entity.Summary = dto.Summary.Trim();
        entity.ImageUrl = dto.ImageUrl.Trim();
        entity.LiveUrl = dto.LiveUrl.Trim();
        entity.DeliverablesJson = JsonSerializer.Serialize(dto.Deliverables ?? new List<string>());
        entity.IsFeatured = dto.IsFeatured;
        entity.IsPublished = dto.IsPublished;
        entity.DisplayOrder = dto.DisplayOrder;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ProjectsKey);
        await LogAudit("UpdateProject", entity.Id.ToString(), entity.Title);

        return Ok(entity);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Projects.FindAsync(id);
        if (entity == null) return NotFound();

        var title = entity.Title;
        _db.Projects.Remove(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ProjectsKey);
        await LogAudit("DeleteProject", id.ToString(), title);

        return NoContent();
    }

    private static string GenerateSlug(string input)
    {
        var slug = Regex.Replace(input.Trim().ToLowerInvariant(), @"[^a-z0-9\s-]", "");
        slug = Regex.Replace(slug, @"\s+", "-").Trim('-');
        return string.IsNullOrWhiteSpace(slug) ? Guid.NewGuid().ToString("N")[..8] : slug;
    }

    private Task LogAudit(string action, string id, string details)
    {
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        return _audit.LogAsync(uid, email, action, "Project", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
