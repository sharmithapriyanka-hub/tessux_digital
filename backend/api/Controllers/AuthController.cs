using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private const string RefreshCookieName = "tessux_refresh_token";
    private readonly UserManager<AdminUser> _userManager;
    private readonly ApplicationDbContext _db;
    private readonly JwtTokenService _jwt;
    private readonly AuditService _audit;
    private readonly IConfiguration _config;
    private readonly IHostEnvironment _env;

    public AuthController(
        UserManager<AdminUser> userManager,
        ApplicationDbContext db,
        JwtTokenService jwt,
        AuditService audit,
        IConfiguration config,
        IHostEnvironment env
    )
    {
        _userManager = userManager;
        _db = db;
        _jwt = jwt;
        _audit = audit;
        _config = config;
        _env = env;
    }

    [HttpPost("login")]
    [EnableRateLimiting("auth")]
    public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest req)
    {
        var user = await _userManager.FindByEmailAsync(req.Email.Trim());
        if (user == null || !user.IsActive)
        {
            await _audit.LogAsync(null, req.Email, "LoginFailed", "AdminUser", null, "Invalid or inactive account", GetClientIp());
            return Unauthorized(new { error = "Invalid email or password." });
        }

        if (await _userManager.IsLockedOutAsync(user))
            return StatusCode(429, new { error = "Account temporarily locked due to failed login attempts." });

        var valid = await _userManager.CheckPasswordAsync(user, req.Password);
        if (!valid)
        {
            await _userManager.AccessFailedAsync(user);
            await _audit.LogAsync(user.Id, user.Email!, "LoginFailed", "AdminUser", user.Id.ToString(), "Wrong password", GetClientIp());
            return Unauthorized(new { error = "Invalid email or password." });
        }

        await _userManager.ResetAccessFailedCountAsync(user);
        var roles = await _userManager.GetRolesAsync(user);
        var (accessToken, expiresAt) = _jwt.GenerateAccessToken(user, roles);

        var rawRefresh = JwtTokenService.GenerateSecureRefreshToken();
        var refreshDays = int.TryParse(_config["Jwt:RefreshTokenDays"], out var d) ? d : 7;

        _db.RefreshTokens.Add(new RefreshToken
        {
            TokenHash = JwtTokenService.HashToken(rawRefresh),
            UserId = user.Id,
            ExpiresAt = DateTime.UtcNow.AddDays(refreshDays),
            CreatedByIp = GetClientIp(),
        });
        await _db.SaveChangesAsync();

        SetRefreshCookie(rawRefresh, refreshDays);
        await _audit.LogAsync(user.Id, user.Email!, "LoginSuccess", "AdminUser", user.Id.ToString(), "Dashboard login", GetClientIp());

        return Ok(new AuthResponse(
            accessToken,
            expiresAt,
            new AuthUserDto(user.Id, user.FullName, user.Email!, user.JobTitle, user.AvatarUrl, roles)
        ));
    }

    [HttpPost("refresh")]
    public async Task<ActionResult<AuthResponse>> Refresh()
    {
        if (!Request.Cookies.TryGetValue(RefreshCookieName, out var rawToken) || string.IsNullOrWhiteSpace(rawToken))
            return Unauthorized(new { error = "Refresh token missing." });

        var hash = JwtTokenService.HashToken(rawToken);
        var existing = await _db.RefreshTokens
            .Include(r => r.User)
            .FirstOrDefaultAsync(r => r.TokenHash == hash);

        if (existing == null)
            return Unauthorized(new { error = "Invalid refresh token." });

        // Reuse detection: revoke all active tokens if a revoked token is replayed
        if (existing.RevokedAt != null)
        {
            var activeTokens = await _db.RefreshTokens
                .Where(r => r.UserId == existing.UserId && r.RevokedAt == null)
                .ToListAsync();
            foreach (var t in activeTokens)
                t.RevokedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            ClearRefreshCookie();
            return Unauthorized(new { error = "Refresh token reuse detected. Please sign in again." });
        }

        if (existing.ExpiresAt <= DateTime.UtcNow || !existing.User.IsActive)
        {
            ClearRefreshCookie();
            return Unauthorized(new { error = "Session expired. Please sign in again." });
        }

        var newRawRefresh = JwtTokenService.GenerateSecureRefreshToken();
        var newHash = JwtTokenService.HashToken(newRawRefresh);
        var refreshDays = int.TryParse(_config["Jwt:RefreshTokenDays"], out var d) ? d : 7;

        existing.RevokedAt = DateTime.UtcNow;
        existing.ReplacedByTokenHash = newHash;

        _db.RefreshTokens.Add(new RefreshToken
        {
            TokenHash = newHash,
            UserId = existing.UserId,
            ExpiresAt = DateTime.UtcNow.AddDays(refreshDays),
            CreatedByIp = GetClientIp(),
        });
        await _db.SaveChangesAsync();

        var roles = await _userManager.GetRolesAsync(existing.User);
        var (accessToken, expiresAt) = _jwt.GenerateAccessToken(existing.User, roles);

        SetRefreshCookie(newRawRefresh, refreshDays);

        return Ok(new AuthResponse(
            accessToken,
            expiresAt,
            new AuthUserDto(existing.User.Id, existing.User.FullName, existing.User.Email!, existing.User.JobTitle, existing.User.AvatarUrl, roles)
        ));
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        if (Request.Cookies.TryGetValue(RefreshCookieName, out var rawToken) && !string.IsNullOrWhiteSpace(rawToken))
        {
            var hash = JwtTokenService.HashToken(rawToken);
            var existing = await _db.RefreshTokens.FirstOrDefaultAsync(r => r.TokenHash == hash);
            if (existing != null && existing.RevokedAt == null)
            {
                existing.RevokedAt = DateTime.UtcNow;
                await _db.SaveChangesAsync();
            }
        }
        ClearRefreshCookie();
        return Ok(new { message = "Signed out successfully." });
    }

    [HttpPost("forgot-password")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest req)
    {
        var user = await _userManager.FindByEmailAsync(req.Email.Trim());
        if (user == null || !user.IsActive)
        {
            // Never leak account existence
            return Ok(new { message = "If that account exists, a password reset link has been generated." });
        }

        var token = await _userManager.GeneratePasswordResetTokenAsync(user);
        await _audit.LogAsync(user.Id, user.Email!, "ForgotPasswordRequested", "AdminUser", user.Id.ToString(), "Reset token generated", GetClientIp());

        // In Development only, return the reset token so QA can test end-to-end without SMTP server
        if (_env.IsDevelopment())
        {
            return Ok(new
            {
                message = "Password reset token generated (development mode).",
                devResetToken = token
            });
        }

        return Ok(new { message = "If that account exists, a password reset link has been sent." });
    }

    [HttpPost("reset-password")]
    [EnableRateLimiting("auth")]
    public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordRequest req)
    {
        var user = await _userManager.FindByEmailAsync(req.Email.Trim());
        if (user == null)
            return BadRequest(new { error = "Invalid password reset request." });

        var result = await _userManager.ResetPasswordAsync(user, req.Token, req.NewPassword);
        if (!result.Succeeded)
            return BadRequest(new { error = string.Join(" ", result.Errors.Select(e => e.Description)) });

        // Revoke all refresh tokens upon password reset
        var tokens = await _db.RefreshTokens.Where(r => r.UserId == user.Id && r.RevokedAt == null).ToListAsync();
        foreach (var t in tokens) t.RevokedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();

        await _audit.LogAsync(user.Id, user.Email!, "PasswordReset", "AdminUser", user.Id.ToString(), "Password reset via token", GetClientIp());
        return Ok(new { message = "Password updated successfully. Please sign in." });
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<AuthUserDto>> Me()
    {
        var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var user = await _userManager.FindByIdAsync(userId.ToString());
        if (user == null || !user.IsActive)
            return Unauthorized();

        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new AuthUserDto(user.Id, user.FullName, user.Email!, user.JobTitle, user.AvatarUrl, roles));
    }

    private void SetRefreshCookie(string token, int days)
    {
        var useCrossSiteCookie = !_env.IsDevelopment() && Request.IsHttps;
        Response.Cookies.Append(RefreshCookieName, token, new CookieOptions
        {
            HttpOnly = true,
            Secure = Request.IsHttps,
            SameSite = useCrossSiteCookie ? SameSiteMode.None : SameSiteMode.Lax,
            Expires = DateTimeOffset.UtcNow.AddDays(days),
            Path = "/api/auth"
        });
    }

    private void ClearRefreshCookie()
    {
        var useCrossSiteCookie = !_env.IsDevelopment() && Request.IsHttps;
        Response.Cookies.Delete(RefreshCookieName, new CookieOptions
        {
            HttpOnly = true,
            Secure = Request.IsHttps,
            SameSite = useCrossSiteCookie ? SameSiteMode.None : SameSiteMode.Lax,
            Path = "/api/auth"
        });
    }

    private string? GetClientIp() => HttpContext.Connection.RemoteIpAddress?.ToString();
}
