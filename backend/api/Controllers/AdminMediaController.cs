using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/media")]
[Authorize(Roles = "Admin,Staff")]
public class AdminMediaController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly MediaStorageService _storage;
    private readonly AuditService _audit;

    public AdminMediaController(ApplicationDbContext db, MediaStorageService storage, AuditService audit)
    {
        _db = db;
        _storage = storage;
        _audit = audit;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? folder)
    {
        var query = _db.MediaFiles.AsQueryable();
        if (!string.IsNullOrWhiteSpace(folder))
            query = query.Where(m => m.Folder == folder);

        return Ok(await query.OrderByDescending(m => m.CreatedAt).ToListAsync());
    }

    [HttpPost("upload")]
    [RequestSizeLimit(5_242_880)]
    public async Task<IActionResult> Upload(IFormFile file, [FromForm] string folder = "general", [FromForm] string? altText = null)
    {
        var (storedName, relativeUrl, contentType, sizeBytes) = await _storage.SaveImageAsync(file, folder);
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";

        var entity = new MediaFile
        {
            FileName = Path.GetFileName(file.FileName),
            StoredFileName = storedName,
            Url = relativeUrl,
            ContentType = contentType,
            SizeBytes = sizeBytes,
            Folder = folder.Trim().ToLowerInvariant(),
            AltText = altText?.Trim(),
            UploadedByUserId = uid,
        };

        _db.MediaFiles.Add(entity);
        await _db.SaveChangesAsync();
        await _audit.LogAsync(uid, email, "UploadMedia", "MediaFile", entity.Id.ToString(), entity.Url, HttpContext.Connection.RemoteIpAddress?.ToString());

        return CreatedAtAction(nameof(GetAll), new { id = entity.Id }, entity);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.MediaFiles.FindAsync(id);
        if (entity == null) return NotFound();

        _storage.DeletePhysicalFile(entity.Url);
        _db.MediaFiles.Remove(entity);
        await _db.SaveChangesAsync();

        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        await _audit.LogAsync(uid, email, "DeleteMedia", "MediaFile", id.ToString(), entity.Url, HttpContext.Connection.RemoteIpAddress?.ToString());

        return NoContent();
    }
}
