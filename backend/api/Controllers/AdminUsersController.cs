using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/admin/users")]
[Authorize]
public class AdminUsersController : ControllerBase
{
    private readonly UserManager<AdminUser> _userManager;
    private readonly AuditService _audit;

    public AdminUsersController(UserManager<AdminUser> userManager, AuditService audit)
    {
        _userManager = userManager;
        _audit = audit;
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll()
    {
        var users = await _userManager.Users.OrderBy(u => u.Id).ToListAsync();
        var list = new List<object>();
        foreach (var u in users)
        {
            var roles = await _userManager.GetRolesAsync(u);
            list.Add(new
            {
                u.Id,
                u.FullName,
                u.Email,
                u.JobTitle,
                u.AvatarUrl,
                u.IsActive,
                roles,
                u.CreatedAt,
            });
        }
        return Ok(list);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] CreateStaffUserDto dto)
    {
        if (dto.Role != "Admin" && dto.Role != "Staff")
            return BadRequest(new { error = "Role must be Admin or Staff." });

        if (await _userManager.FindByEmailAsync(dto.Email.Trim()) != null)
            return Conflict(new { error = "An account with that email already exists." });

        var user = new AdminUser
        {
            UserName = dto.Email.Trim(),
            Email = dto.Email.Trim(),
            FullName = dto.FullName.Trim(),
            JobTitle = dto.JobTitle?.Trim(),
            EmailConfirmed = true,
            IsActive = true,
        };

        var result = await _userManager.CreateAsync(user, dto.Password);
        if (!result.Succeeded)
            return BadRequest(new { error = string.Join(" ", result.Errors.Select(e => e.Description)) });

        await _userManager.AddToRoleAsync(user, dto.Role);
        await LogAudit("CreateUser", user.Id.ToString(), $"{user.Email} ({dto.Role})");
        return CreatedAtAction(nameof(GetAll), new { id = user.Id }, new { user.Id, user.FullName, user.Email, role = dto.Role });
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateStaffUserDto dto)
    {
        if (dto.Role != "Admin" && dto.Role != "Staff")
            return BadRequest(new { error = "Role must be Admin or Staff." });

        var user = await _userManager.FindByIdAsync(id.ToString());
        if (user == null) return NotFound();

        user.FullName = dto.FullName.Trim();
        user.JobTitle = dto.JobTitle?.Trim();
        user.IsActive = dto.IsActive;
        user.UpdatedAt = DateTime.UtcNow;

        await _userManager.UpdateAsync(user);

        var currentRoles = await _userManager.GetRolesAsync(user);
        if (!currentRoles.Contains(dto.Role))
        {
            await _userManager.RemoveFromRolesAsync(user, currentRoles);
            await _userManager.AddToRoleAsync(user, dto.Role);
        }

        await LogAudit("UpdateUser", user.Id.ToString(), $"{user.Email} -> {dto.Role}, Active={dto.IsActive}");
        return Ok(new { user.Id, user.FullName, user.Email, user.JobTitle, user.IsActive, role = dto.Role });
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var currentUid = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (currentUid == id.ToString())
            return BadRequest(new { error = "You cannot delete your own active admin account." });

        var user = await _userManager.FindByIdAsync(id.ToString());
        if (user == null) return NotFound();

        await _userManager.DeleteAsync(user);
        await LogAudit("DeleteUser", id.ToString(), user.Email ?? "");
        return NoContent();
    }

    [HttpPut("profile")]
    [Authorize(Roles = "Admin,Staff")]
    public async Task<IActionResult> UpdateOwnProfile([FromBody] UpdateProfileDto dto)
    {
        var uid = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var user = uid == null ? null : await _userManager.FindByIdAsync(uid);
        if (user == null) return Unauthorized();

        user.FullName = dto.FullName.Trim();
        user.JobTitle = dto.JobTitle?.Trim();
        user.AvatarUrl = dto.AvatarUrl?.Trim();
        user.UpdatedAt = DateTime.UtcNow;

        await _userManager.UpdateAsync(user);
        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new AuthUserDto(user.Id, user.FullName, user.Email!, user.JobTitle, user.AvatarUrl, roles));
    }

    [HttpPut("change-password")]
    [Authorize(Roles = "Admin,Staff")]
    public async Task<IActionResult> ChangeOwnPassword([FromBody] ChangePasswordDto dto)
    {
        var uid = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var user = uid == null ? null : await _userManager.FindByIdAsync(uid);
        if (user == null) return Unauthorized();

        var res = await _userManager.ChangePasswordAsync(user, dto.CurrentPassword, dto.NewPassword);
        if (!res.Succeeded)
            return BadRequest(new { error = string.Join(" ", res.Errors.Select(e => e.Description)) });

        await LogAudit("ChangePassword", user.Id.ToString(), user.Email ?? "");
        return Ok(new { message = "Password updated successfully." });
    }

    private Task LogAudit(string action, string id, string details)
    {
        var uid = int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var v) ? v : (int?)null;
        var email = User.FindFirstValue(ClaimTypes.Email) ?? "unknown";
        return _audit.LogAsync(uid, email, action, "AdminUser", id, details, HttpContext.Connection.RemoteIpAddress?.ToString());
    }
}
