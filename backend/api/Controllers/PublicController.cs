using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Data;
using TessuxDigital.Api.DTOs;
using TessuxDigital.Api.Models;
using TessuxDigital.Api.Services;

namespace TessuxDigital.Api.Controllers;

[ApiController]
[Route("api/public")]
public class PublicController : ControllerBase
{
    private readonly ApplicationDbContext _db;
    private readonly PublicCacheService _cache;
    private readonly AuditService _audit;

    public PublicController(ApplicationDbContext db, PublicCacheService cache, AuditService audit)
    {
        _db = db;
        _cache = cache;
        _audit = audit;
    }

    [HttpGet("projects")]
    public async Task<IActionResult> GetProjects()
    {
        var data = await _cache.GetOrCreateAsync(PublicCacheService.ProjectsKey, async () =>
        {
            var items = await _db.Projects
                .Where(p => p.IsPublished)
                .OrderBy(p => p.DisplayOrder)
                .ThenByDescending(p => p.CreatedAt)
                .ToListAsync();

            return items.Select(p => new
            {
                id = p.Slug,
                dbId = p.Id,
                title = p.Title,
                slug = p.Slug,
                category = p.Category,
                clientFocus = p.ClientFocus,
                shortDesc = p.ShortDescription,
                summary = p.Summary,
                image = p.ImageUrl,
                url = p.LiveUrl,
                deliverables = SafeDeserialize<List<string>>(p.DeliverablesJson) ?? new List<string>(),
                isFeatured = p.IsFeatured,
            }).ToList();
        });

        return Ok(data);
    }

    [HttpGet("services")]
    public async Task<IActionResult> GetServices()
    {
        var data = await _cache.GetOrCreateAsync(PublicCacheService.ServicesKey, async () =>
        {
            var items = await _db.Services
                .Where(s => s.IsPublished)
                .OrderBy(s => s.DisplayOrder)
                .ThenBy(s => s.Id)
                .ToListAsync();

            return items.Select(s => new
            {
                id = s.Id,
                slug = $"/{s.Slug}",
                title = s.Title,
                eyebrow = s.Eyebrow,
                category = s.Category,
                headline = s.Headline,
                description = s.Description,
                icon = s.IconName,
                image = s.ImageUrl,
                points = SafeDeserialize<List<string>>(s.PointsJson) ?? new List<string>(),
                tags = SafeDeserialize<List<string>>(s.TagsJson) ?? new List<string>(),
                isFeatured = s.IsFeatured,
                displayOrder = s.DisplayOrder,
            }).ToList();
        });

        return Ok(data);
    }

    [HttpGet("testimonials")]
    public async Task<IActionResult> GetTestimonials()
    {
        var data = await _cache.GetOrCreateAsync(PublicCacheService.TestimonialsKey, async () =>
        {
            return await _db.Testimonials
                .Where(t => t.IsPublished)
                .OrderBy(t => t.DisplayOrder)
                .ThenByDescending(t => t.CreatedAt)
                .Select(t => new
                {
                    id = t.Id,
                    clientName = t.ClientName,
                    roleOrCompany = t.RoleOrCompany,
                    quote = t.Quote,
                    rating = t.Rating,
                    photoUrl = t.PhotoUrl,
                })
                .ToListAsync();
        });

        return Ok(data);
    }

    [HttpGet("website-content")]
    public async Task<IActionResult> GetWebsiteContent()
    {
        var data = await _cache.GetOrCreateAsync(PublicCacheService.WebsiteContentKey, async () =>
        {
            var settings = await _db.WebsiteSettings.FirstOrDefaultAsync();
            var pages = await _db.WebsitePages.Where(p => p.IsPublished).ToListAsync();
            var team = await _db.TeamMembers.Where(t => t.IsActive).OrderBy(t => t.DisplayOrder).ToListAsync();

            return new
            {
                settings = settings == null ? null : new
                {
                    settings.BrandName,
                    settings.LegalName,
                    settings.Email,
                    settings.Phone,
                    settings.Location,
                    settings.LogoUrl,
                    settings.LinkedInUrl,
                    settings.InstagramUrl,
                    businessHours = SafeDeserialize<object>(settings.BusinessHoursJson),
                    settings.FooterDescription,
                    settings.FooterCopyright,
                    settings.SeoDefaultTitle,
                    settings.SeoDefaultDescription,
                    settings.MaintenanceMode,
                },
                pages = pages.ToDictionary(
                    p => p.PageKey,
                    p => new
                    {
                        p.Title,
                        p.HeroEyebrow,
                        p.HeroHeadline,
                        p.HeroSubheadline,
                        body = SafeDeserialize<object>(p.BodyJson),
                        p.SeoTitle,
                        p.SeoDescription,
                    }
                ),
                team = team.Select(t => new
                {
                    t.Id,
                    t.FullName,
                    t.RoleTitle,
                    t.Department,
                    t.PhotoUrl,
                    t.Bio,
                }).ToList(),
            };
        });

        return Ok(data);
    }

    [HttpPost("enquiries")]
    [EnableRateLimiting("public-form")]
    public async Task<IActionResult> SubmitEnquiry([FromBody] CreateEnquiryRequest req)
    {
        var enquiry = new Enquiry
        {
            FullName = req.FullName.Trim(),
            Email = req.Email.Trim(),
            Phone = req.Phone.Trim(),
            ServiceRequired = req.ServiceRequired.Trim(),
            ProjectBudget = req.ProjectBudget.Trim(),
            Description = req.Description.Trim(),
            InquiryType = req.InquiryType.Trim(),
            SourcePage = req.SourcePage.Trim(),
            Status = "New",
        };

        _db.Enquiries.Add(enquiry);
        await _db.SaveChangesAsync();

        await _audit.NotifyAsync(
            $"New {enquiry.InquiryType}: {enquiry.FullName}",
            $"{enquiry.ServiceRequired} ({enquiry.ProjectBudget})",
            "Enquiry",
            enquiry.Id
        );

        return CreatedAtAction(nameof(SubmitEnquiry), new { id = enquiry.Id }, new
        {
            id = enquiry.Id,
            message = "Enquiry received. Our Coimbatore team will reply within one business day."
        });
    }

    [HttpPost("contact")]
    [EnableRateLimiting("public-form")]
    public async Task<IActionResult> SubmitContact([FromBody] CreateContactMessageRequest req)
    {
        var msg = new ContactMessage
        {
            Name = req.Name.Trim(),
            Email = req.Email.Trim(),
            Phone = req.Phone?.Trim(),
            Subject = req.Subject.Trim(),
            Message = req.Message.Trim(),
            SourcePage = req.SourcePage.Trim(),
            Status = "Unread",
        };

        _db.ContactMessages.Add(msg);
        await _db.SaveChangesAsync();

        await _audit.NotifyAsync(
            $"Contact message from {msg.Name}",
            msg.Subject,
            "ContactMessage",
            msg.Id
        );

        return CreatedAtAction(nameof(SubmitContact), new { id = msg.Id }, new
        {
            id = msg.Id,
            message = "Message sent successfully. Our team will respond within one business day."
        });
    }

    private static T? SafeDeserialize<T>(string json)
    {
        if (string.IsNullOrWhiteSpace(json)) return default;
        try
        {
            return JsonSerializer.Deserialize<T>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        }
        catch
        {
            return default;
        }
    }
}
