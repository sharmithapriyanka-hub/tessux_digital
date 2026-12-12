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
[Route("api/admin/testimonials")]
[Authorize(Roles = "Admin,Staff")]
public class AdminTestimonialsController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;
    private readonly AuditService _audit;

    public AdminTestimonialsController(ApplicationDbContext db, PublicCacheService cache, AuditService audit)
    {
        _db = db;
        _cache = cache;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await _db.Testimonials.OrderBy(t => t.DisplayOrder).ThenByDescending(t => t.CreatedAt).ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TestimonialUpsertDto dto)
    {
        var entity = new Testimonial
        {
            ClientName = dto.ClientName.Trim(),
            RoleOrCompany = dto.RoleOrCompany.Trim(),
            Quote = dto.Quote.Trim(),
            Rating = Math.Clamp(dto.Rating, 1, 5),
            PhotoUrl = dto.PhotoUrl?.Trim(),
            IsPublished = dto.IsPublished,
            DisplayOrder = dto.DisplayOrder,
        };
        _db.Testimonials.Add(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.TestimonialsKey);
        await LogAudit("CreateTestimonial", entity.Id.ToString(), entity.ClientName);
        return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] TestimonialUpsertDto dto)
    {
        var entity = await _db.Testimonials.FindAsync(id);
        if (entity == null) return NotFound();

        entity.ClientName = dto.ClientName.Trim();
        entity.RoleOrCompany = dto.RoleOrCompany.Trim();
        entity.Quote = dto.Quote.Trim();
        entity.Rating = Math.Clamp(dto.Rating, 1, 5);
        entity.PhotoUrl = dto.PhotoUrl?.Trim();
        entity.IsPublished = dto.IsPublished;
        entity.DisplayOrder = dto.DisplayOrder;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.TestimonialsKey);
        await LogAudit("UpdateTestimonial", entity.Id.ToString(), entity.ClientName);
        return Ok(entity);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Testimonials.FindAsync(id);
        if (entity == null) return NotFound();
        var name = entity.ClientName;
        _db.Testimonials.Remove(entity);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.TestimonialsKey);
        await LogAudit("DeleteTestimonial", id.ToString(), name);
        return NoContent();
    }

    private Task LogAudit(string action, string id, string details)
    {
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        return _audit.LogAsync(uid, email, action, "Testimonial", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
