using System.ComponentModel.DataAnnotations;

namespace TessuxDigital.Api.DTOs;

// ── Auth DTOs ──
public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required, MinLength(6)] string Password
);

public record ForgotPasswordRequest([Required, EmailAddress] string Email);

public record ResetPasswordRequest(
    [Required, EmailAddress] string Email,
    [Required] string Token,
    [Required, MinLength(8)] string NewPassword
);

public record AuthUserDto(int Id, string FullName, string Email, string? JobTitle, string? AvatarUrl, IList<string> Roles);

public record AuthResponse(string AccessToken, DateTime ExpiresAt, AuthUserDto User);

// ── Public Form DTOs ──
public record CreateEnquiryRequest(
    [Required, MinLength(2), MaxLength(160)] string FullName,
    [Required, EmailAddress, MaxLength(180)] string Email,
    [Required, MinLength(7), MaxLength(30)] string Phone,
    [Required, MaxLength(160)] string ServiceRequired,
    [Required, MaxLength(160)] string ProjectBudget,
    [Required, MinLength(15), MaxLength(4000)] string Description,
    [MaxLength(40)] string InquiryType = "enquiry",
    [MaxLength(200)] string SourcePage = "/"
);

public record CreateContactMessageRequest(
    [Required, MinLength(2), MaxLength(150)] string Name,
    [Required, EmailAddress, MaxLength(180)] string Email,
    [MaxLength(30)] string? Phone,
    [Required, MinLength(2), MaxLength(200)] string Subject,
    [Required, MinLength(10), MaxLength(4000)] string Message,
    [MaxLength(200)] string SourcePage = "/"
);

// ── Admin Project DTOs ──
public record ProjectUpsertDto(
    [Required, MaxLength(180)] string Title,
    [MaxLength(180)] string? Slug,
    [Required, MaxLength(80)] string Category,
    [MaxLength(120)] string ClientFocus,
    [Required, MaxLength(500)] string ShortDescription,
    [MaxLength(2500)] string Summary,
    [MaxLength(500)] string ImageUrl,
    [MaxLength(500)] string LiveUrl,
    List<string> Deliverables,
    bool IsFeatured,
    bool IsPublished,
    int DisplayOrder
);

// ── Admin Service DTOs ──
public record ServiceUpsertDto(
    [Required, MaxLength(180)] string Title,
    [MaxLength(180)] string? Slug,
    [MaxLength(80)] string Eyebrow,
    [Required, MaxLength(80)] string Category,
    [MaxLength(240)] string Headline,
    [Required, MaxLength(1500)] string Description,
    [MaxLength(80)] string IconName,
    [MaxLength(500)] string ImageUrl,
    List<string> Points,
    List<string> Tags,
    int DisplayOrder,
    bool IsFeatured,
    bool IsPublished
);

// ── Admin Client DTOs ──
public record ClientUpsertDto(
    [Required, MaxLength(180)] string CompanyName,
    [Required, MaxLength(150)] string ContactPerson,
    [Required, EmailAddress, MaxLength(180)] string Email,
    [MaxLength(30)] string Phone,
    [MaxLength(120)] string Industry,
    [MaxLength(300)] string? Website,
    [MaxLength(40)] string Status,
    [MaxLength(1000)] string? Notes,
    bool IsActive
);

// ── Admin Testimonial DTOs ──
public record TestimonialUpsertDto(
    [Required, MaxLength(150)] string ClientName,
    [Required, MaxLength(180)] string RoleOrCompany,
    [Required, MaxLength(1500)] string Quote,
    [Range(1, 5)] int Rating,
    [MaxLength(500)] string? PhotoUrl,
    bool IsPublished,
    int DisplayOrder
);

// ── Admin Enquiry & Message Updates ──
public record EnquiryUpdateDto(
    [Required, MaxLength(40)] string Status,
    [MaxLength(2000)] string? Notes,
    int? AssignedToUserId
);

public record ContactMessageUpdateDto([Required, MaxLength(40)] string Status);

// ── Team Member DTOs ──
public record TeamMemberUpsertDto(
    [Required, MaxLength(150)] string FullName,
    [Required, MaxLength(150)] string RoleTitle,
    [Required, MaxLength(100)] string Department,
    [EmailAddress, MaxLength(180)] string? Email,
    [MaxLength(500)] string? PhotoUrl,
    [MaxLength(1000)] string? Bio,
    bool IsActive,
    int DisplayOrder
);

// ── Website Content & Settings DTOs ──
public record WebsitePageUpdateDto(
    [Required, MaxLength(160)] string Title,
    [MaxLength(160)] string HeroEyebrow,
    [MaxLength(300)] string HeroHeadline,
    [MaxLength(1000)] string HeroSubheadline,
    object Body,
    [MaxLength(200)] string SeoTitle,
    [MaxLength(500)] string SeoDescription,
    bool IsPublished
);

public record WebsiteSettingUpdateDto(
    [Required, MaxLength(150)] string BrandName,
    [Required, MaxLength(200)] string LegalName,
    [Required, EmailAddress, MaxLength(180)] string Email,
    [Required, MaxLength(40)] string Phone,
    [Required, MaxLength(200)] string Location,
    [MaxLength(500)] string LogoUrl,
    [MaxLength(300)] string LinkedInUrl,
    [MaxLength(300)] string InstagramUrl,
    string BusinessHoursJson,
    [MaxLength(500)] string FooterDescription,
    [MaxLength(250)] string FooterCopyright,
    [MaxLength(200)] string SeoDefaultTitle,
    [MaxLength(500)] string SeoDefaultDescription,
    bool MaintenanceMode
);

// ── User & Role Management DTOs ──
public record CreateStaffUserDto(
    [Required, MaxLength(150)] string FullName,
    [Required, EmailAddress] string Email,
    [Required, MinLength(8)] string Password,
    [MaxLength(120)] string? JobTitle,
    [Required] string Role
);

public record UpdateStaffUserDto(
    [Required, MaxLength(150)] string FullName,
    [MaxLength(120)] string? JobTitle,
    [Required] string Role,
    bool IsActive
);

public record UpdateProfileDto(
    [Required, MaxLength(150)] string FullName,
    [MaxLength(120)] string? JobTitle,
    [MaxLength(500)] string? AvatarUrl
);

public record ChangePasswordDto(
    [Required] string CurrentPassword,
    [Required, MinLength(8)] string NewPassword
);
