using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/contact-messages")]
[Authorize(Roles = "Admin,Staff")]
public class AdminContactMessagesController : ControllerBase
{
    private readonly ApplicationDbContext _db;

    public AdminContactMessagesController(ApplicationDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? status, [FromQuery] string? search)
    {
        var query = _db.ContactMessages.AsQueryable();
        if (!string.IsNullOrWhiteSpace(status))
            query = query.Where(m => m.Status == status);
        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim().ToLower();
            query = query.Where(m => m.Name.ToLower().Contains(s) || m.Email.ToLower().Contains(s) || m.Subject.ToLower().Contains(s));
        }

        return Ok(await query.OrderByDescending(m => m.CreatedAt).ToListAsync());
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] ContactMessageUpdateDto dto)
    {
        var msg = await _db.ContactMessages.FindAsync(id);
        if (msg == null) return NotFound();
        msg.Status = dto.Status.Trim();
        await _db.SaveChangesAsync();
        return Ok(msg);
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var msg = await _db.ContactMessages.FindAsync(id);
        if (msg == null) return NotFound();
        _db.ContactMessages.Remove(msg);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
