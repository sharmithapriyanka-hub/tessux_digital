namespace TessuxDigital.Api.Models;

public abstract class BaseEntity
{
    public int Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

public class Project : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string ClientFocus { get; set; } = string.Empty;
    public string ShortDescription { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public string LiveUrl { get; set; } = string.Empty;
    public string DeliverablesJson { get; set; } = "[]";
    public bool IsFeatured { get; set; } = true;
    public bool IsPublished { get; set; } = true;
    public int DisplayOrder { get; set; } = 0;
}

public class ServiceItem : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Eyebrow { get; set; } = "Development";
    public string Category { get; set; } = "Engineering";
    public string Headline { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string IconName { get; set; } = "Globe";
    public string ImageUrl { get; set; } = string.Empty;
    public string PointsJson { get; set; } = "[]";
    public string TagsJson { get; set; } = "[]";
    public int DisplayOrder { get; set; } = 0;
    public bool IsFeatured { get; set; } = true;
    public bool IsPublished { get; set; } = true;
}

public class Client : BaseEntity
{
    public string CompanyName { get; set; } = string.Empty;
    public string ContactPerson { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Industry { get; set; } = string.Empty;
    public string? Website { get; set; }
    public string Status { get; set; } = "Active";
    public string? Notes { get; set; }
    public bool IsActive { get; set; } = true;
}

public class Enquiry : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string ServiceRequired { get; set; } = string.Empty;
    public string ProjectBudget { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string InquiryType { get; set; } = "enquiry";
    public string Status { get; set; } = "New";
    public string SourcePage { get; set; } = "/";
    public string? Notes { get; set; }
    public int? AssignedToUserId { get; set; }
    public AdminUser? AssignedToUser { get; set; }
}

public class Testimonial : BaseEntity
{
    public string ClientName { get; set; } = string.Empty;
    public string RoleOrCompany { get; set; } = string.Empty;
    public string Quote { get; set; } = string.Empty;
    public int Rating { get; set; } = 5;
    public string? PhotoUrl { get; set; }
    public bool IsPublished { get; set; } = false;
    public int DisplayOrder { get; set; } = 0;
}

public class WebsitePage : BaseEntity
{
    public string PageKey { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string HeroEyebrow { get; set; } = string.Empty;
    public string HeroHeadline { get; set; } = string.Empty;
    public string HeroSubheadline { get; set; } = string.Empty;
    public string BodyJson { get; set; } = "{}";
    public string SeoTitle { get; set; } = string.Empty;
    public string SeoDescription { get; set; } = string.Empty;
    public bool IsPublished { get; set; } = true;
}

public class WebsiteSetting : BaseEntity
{
    public string BrandName { get; set; } = "Tessux Digital";
    public string LegalName { get; set; } = "Tessux Digital Private Limited";
    public string Email { get; set; } = "tessuxdigital@gmail.com";
    public string Phone { get; set; } = "+91 6383258945";
    public string Location { get; set; } = "Coimbatore, Tamil Nadu, India";
    public string LogoUrl { get; set; } = "/assets/images/logo.png";
    public string LinkedInUrl { get; set; } = "https://www.linkedin.com/company/tessux-digital/";
    public string InstagramUrl { get; set; } = "https://www.instagram.com/tessux_digital/";
    public string BusinessHoursJson { get; set; } = "[]";
    public string FooterDescription { get; set; } = string.Empty;
    public string FooterCopyright { get; set; } = "© 2026 Tessux Digital Private Limited. All Rights Reserved.";
    public string SeoDefaultTitle { get; set; } = string.Empty;
    public string SeoDefaultDescription { get; set; } = string.Empty;
    public bool MaintenanceMode { get; set; } = false;
}

public class MediaFile : BaseEntity
{
    public string FileName { get; set; } = string.Empty;
    public string StoredFileName { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long SizeBytes { get; set; }
    public string Folder { get; set; } = "general";
    public string? AltText { get; set; }
    public int? UploadedByUserId { get; set; }
    public AdminUser? UploadedByUser { get; set; }
}

public class TeamMember : BaseEntity
{
    public string FullName { get; set; } = string.Empty;
    public string RoleTitle { get; set; } = string.Empty;
    public string Department { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? PhotoUrl { get; set; }
    public string? Bio { get; set; }
    public bool IsActive { get; set; } = true;
    public int DisplayOrder { get; set; } = 0;
}

public class ContactMessage : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string Subject { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Status { get; set; } = "Unread";
    public string SourcePage { get; set; } = "/";
}

public class Notification : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Category { get; set; } = "Enquiry";
    public bool IsRead { get; set; } = false;
    public int? RelatedEntityId { get; set; }
}

public class AuditLog
{
    public int Id { get; set; }
    public int? UserId { get; set; }
    public AdminUser? User { get; set; }
    public string UserEmail { get; set; } = string.Empty;
    public string Action { get; set; } = string.Empty;
    public string EntityName { get; set; } = string.Empty;
    public string? EntityId { get; set; }
    public string? Details { get; set; }
    public string? IpAddress { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
