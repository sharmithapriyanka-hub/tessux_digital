using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/website")]
[Authorize(Roles = "Admin,Staff")]
public class AdminWebsiteController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;
    private readonly AuditService _audit;

    public AdminWebsiteController(ApplicationDbContext db, PublicCacheService cache, AuditService audit)
    {
        _db = db;
        _cache = cache;
        _audit = audit;
    }

    [HttpGet("pages")]
    public async Task<IActionResult> GetPages()
    {
        var pages = await _db.WebsitePages.OrderBy(p => p.Id).ToListAsync();
        return Ok(pages.Select(p => new
        {
            p.Id,
            p.PageKey,
            p.Title,
            p.HeroEyebrow,
            p.HeroHeadline,
            p.HeroSubheadline,
            body = SafeDeserialize(p.BodyJson),
            p.SeoTitle,
            p.SeoDescription,
            p.IsPublished,
            p.UpdatedAt,
        }));
    }

    [HttpPut("pages/{pageKey}")]
    public async Task<IActionResult> UpdatePage(string pageKey, [FromBody] WebsitePageUpdateDto dto)
    {
        var page = await _db.WebsitePages.FirstOrDefaultAsync(p => p.PageKey == pageKey);
        if (page == null) return NotFound();

        page.Title = dto.Title.Trim();
        page.HeroEyebrow = dto.HeroEyebrow.Trim();
        page.HeroHeadline = dto.HeroHeadline.Trim();
        page.HeroSubheadline = dto.HeroSubheadline.Trim();
        page.BodyJson = dto.Body is JsonElement el ? el.GetRawText() : JsonSerializer.Serialize(dto.Body);
        page.SeoTitle = dto.SeoTitle.Trim();
        page.SeoDescription = dto.SeoDescription.Trim();
        page.IsPublished = dto.IsPublished;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.WebsiteContentKey);
        await LogAudit("UpdateWebsitePage", page.PageKey, page.Title);

        return Ok(page);
    }

    [HttpGet("settings")]
    public async Task<IActionResult> GetSettings()
    {
        var settings = await _db.WebsiteSettings.FirstOrDefaultAsync();
        return settings == null ? NotFound() : Ok(settings);
    }

    [HttpPut("settings")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateSettings([FromBody] WebsiteSettingUpdateDto dto)
    {
        var settings = await _db.WebsiteSettings.FirstOrDefaultAsync();
        if (settings == null) return NotFound();

        settings.BrandName = dto.BrandName.Trim();
        settings.LegalName = dto.LegalName.Trim();
        settings.Email = dto.Email.Trim();
        settings.Phone = dto.Phone.Trim();
        settings.Location = dto.Location.Trim();
        settings.LogoUrl = dto.LogoUrl.Trim();
        settings.LinkedInUrl = dto.LinkedInUrl.Trim();
        settings.InstagramUrl = dto.InstagramUrl.Trim();
        settings.BusinessHoursJson = dto.BusinessHoursJson;
        settings.FooterDescription = dto.FooterDescription.Trim();
        settings.FooterCopyright = dto.FooterCopyright.Trim();
        settings.SeoDefaultTitle = dto.SeoDefaultTitle.Trim();
        settings.SeoDefaultDescription = dto.SeoDefaultDescription.Trim();
        settings.MaintenanceMode = dto.MaintenanceMode;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.WebsiteContentKey);
        await LogAudit("UpdateWebsiteSettings", settings.Id.ToString(), settings.BrandName);

        return Ok(settings);
    }

    private static object? SafeDeserialize(string json)
    {
        try { return JsonSerializer.Deserialize<object>(json); }
        catch { return null; }
    }

    private Task LogAudit(string action, string id, string details)
    {
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        return _audit.LogAsync(uid, email, action, "WebsiteContent", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
