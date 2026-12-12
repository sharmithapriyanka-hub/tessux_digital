using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/team")]
[Authorize(Roles = "Admin,Staff")]
public class AdminTeamController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;

    public AdminTeamController(ApplicationDbContext db, PublicCacheService cache)
    {
        _db = db;
        _cache = cache;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await _db.TeamMembers.OrderBy(t => t.DisplayOrder).ThenBy(t => t.Id).ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] TeamMemberUpsertDto dto)
    {
        var member = new TeamMember
        {
            FullName = dto.FullName.Trim(),
            RoleTitle = dto.RoleTitle.Trim(),
            Department = dto.Department.Trim(),
            Email = dto.Email?.Trim(),
            PhotoUrl = dto.PhotoUrl?.Trim(),
            Bio = dto.Bio?.Trim(),
            IsActive = dto.IsActive,
            DisplayOrder = dto.DisplayOrder,
        };
        _db.TeamMembers.Add(member);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.WebsiteContentKey);
        return CreatedAtAction(nameof(GetAll), new { id = member.Id }, member);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] TeamMemberUpsertDto dto)
    {
        var member = await _db.TeamMembers.FindAsync(id);
        if (member == null) return NotFound();

        member.FullName = dto.FullName.Trim();
        member.RoleTitle = dto.RoleTitle.Trim();
        member.Department = dto.Department.Trim();
        member.Email = dto.Email?.Trim();
        member.PhotoUrl = dto.PhotoUrl?.Trim();
        member.Bio = dto.Bio?.Trim();
        member.IsActive = dto.IsActive;
        member.DisplayOrder = dto.DisplayOrder;

        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.WebsiteContentKey);
        return Ok(member);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var member = await _db.TeamMembers.FindAsync(id);
        if (member == null) return NotFound();
        _db.TeamMembers.Remove(member);
        await _db.SaveChangesAsync();
        _cache.Invalidate(PublicCacheService.WebsiteContentKey);
        return NoContent();
    }
}
