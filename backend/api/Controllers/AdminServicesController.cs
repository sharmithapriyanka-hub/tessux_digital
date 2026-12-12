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
[Route("api/admin/services")]
[Authorize(Roles = "Admin,Staff")]
public class AdminServicesController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;
    private readonly AuditService _audit;

    public AdminServicesController(ApplicationDbContext db, PublicCacheService cache, AuditService audit)
    {
        _db = db;
        _cache = cache;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? search, [FromQuery] string? category)
    {
        var query = _db.Services.AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(x => x.Title.ToLower().Contains(s) || x.Description.ToLower().Contains(s));
        }
        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(x => x.Category == category);
        }

        var items = await query.OrderBy(x => x.DisplayOrder).ThenBy(x => x.Id).ToListAsync();
        return Ok(items.Select(s => new
        {
            s.Id,
            s.Title,
            s.Slug,
            s.Eyebrow,
            s.Category,
            s.Headline,
            s.Description,
            s.IconName,
            s.ImageUrl,
            points = JsonSerializer.Deserialize<List<string>>(s.PointsJson) ?? new List<string>(),
            tags = JsonSerializer.Deserialize<List<string>>(s.TagsJson) ?? new List<string>(),
            s.DisplayOrder,
            s.IsFeatured,
            s.IsPublished,
            s.CreatedAt,
            s.UpdatedAt,
        }));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] ServiceUpsertDto dto)
    {
        var slug = GenerateSlug(string.IsNullOrWhiteSpace(dto.Slug) ? dto.Title : dto.Slug);
        if (await _db.Services.AnyAsync(s => s.Slug == slug))
            slug = $"{slug}-{DateTimeOffset.UtcNow.ToUnixTimeSeconds()}";

        var entity = new ServiceItem
        {
            Title = dto.Title.Trim(),
            Slug = slug,
            Eyebrow = dto.Eyebrow.Trim(),
            Category = dto.Category.Trim(),
            Headline = dto.Headline.Trim(),
            Description = dto.Description.Trim(),
            IconName = string.IsNullOrWhiteSpace(dto.IconName) ? "Globe" : dto.IconName.Trim(),
            ImageUrl = dto.ImageUrl.Trim(),
            PointsJson = JsonSerializer.Serialize(dto.Points ?? new List<string>()),
            TagsJson = JsonSerializer.Serialize(dto.Tags ?? new List<string>()),
            DisplayOrder = dto.DisplayOrder,
            IsFeatured = dto.IsFeatured,
            IsPublished = dto.IsPublished,
        };

        _db.Services.Add(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ServicesKey);
        await LogAudit("CreateService", entity.Id.ToString(), entity.Title);

        return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] ServiceUpsertDto dto)
    {
        var entity = await _db.Services.FindAsync(id);
        if (entity == null) return NotFound();

        entity.Title = dto.Title.Trim();
        if (!string.IsNullOrWhiteSpace(dto.Slug))
        {
            var nextSlug = GenerateSlug(dto.Slug);
            if (nextSlug != entity.Slug && !await _db.Services.AnyAsync(s => s.Slug == nextSlug && s.Id != id))
                entity.Slug = nextSlug;
        }
        entity.Eyebrow = dto.Eyebrow.Trim();
        entity.Category = dto.Category.Trim();
        entity.Headline = dto.Headline.Trim();
        entity.Description = dto.Description.Trim();
        entity.IconName = string.IsNullOrWhiteSpace(dto.IconName) ? "Globe" : dto.IconName.Trim();
        entity.ImageUrl = dto.ImageUrl.Trim();
        entity.PointsJson = JsonSerializer.Serialize(dto.Points ?? new List<string>());
        entity.TagsJson = JsonSerializer.Serialize(dto.Tags ?? new List<string>());
        entity.DisplayOrder = dto.DisplayOrder;
        entity.IsFeatured = dto.IsFeatured;
        entity.IsPublished = dto.IsPublished;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ServicesKey);
        await LogAudit("UpdateService", entity.Id.ToString(), entity.Title);

        return Ok(entity);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Services.FindAsync(id);
        if (entity == null) return NotFound();

        var title = entity.Title;
        _db.Services.Remove(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.ServicesKey);
        await LogAudit("DeleteService", id.ToString(), title);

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
        return _audit.LogAsync(uid, email, action, "Service", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
