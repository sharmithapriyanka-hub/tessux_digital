using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Models;

namespace TessuxDigital.Api.Data;

public class ApplicationDbContext : IdentityDbContext<AdminUser, ApplicationRole, int>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ServiceItem> Services => Set<ServiceItem>();
    public DbSet<Client> Clients => Set<Client>();
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();
    public DbSet<Testimonial> Testimonials => Set<Testimonial>();
    public DbSet<WebsitePage> WebsitePages => Set<WebsitePage>();
    public DbSet<WebsiteSetting> WebsiteSettings => Set<WebsiteSetting>();
    public DbSet<MediaFile> MediaFiles => Set<MediaFile>();
    public DbSet<TeamMember> TeamMembers => Set<TeamMember>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<Notification> Notifications => Set<Notification>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<AdminUser>().ToTable("AdminUsers");
        builder.Entity<ApplicationRole>().ToTable("Roles");
        builder.Entity<IdentityUserRole<int>>().ToTable("AdminUserRoles");
        builder.Entity<IdentityUserClaim<int>>().ToTable("AdminUserClaims");
        builder.Entity<IdentityUserLogin<int>>().ToTable("AdminUserLogins");
        builder.Entity<IdentityRoleClaim<int>>().ToTable("RoleClaims");
        builder.Entity<IdentityUserToken<int>>().ToTable("AdminUserTokens");

        builder.Entity<Project>(e =>
        {
            e.ToTable("Projects");
            e.HasIndex(x => x.Slug).IsUnique();
            e.Property(x => x.Title).HasMaxLength(180).IsRequired();
            e.Property(x => x.Slug).HasMaxLength(180).IsRequired();
            e.Property(x => x.Category).HasMaxLength(80).IsRequired();
        });

        builder.Entity<ServiceItem>(e =>
        {
            e.ToTable("Services");
            e.HasIndex(x => x.Slug).IsUnique();
            e.Property(x => x.Title).HasMaxLength(180).IsRequired();
            e.Property(x => x.Slug).HasMaxLength(180).IsRequired();
        });

        builder.Entity<Client>(e =>
        {
            e.ToTable("Clients");
            e.Property(x => x.CompanyName).HasMaxLength(180).IsRequired();
            e.Property(x => x.Email).HasMaxLength(180).IsRequired();
        });

        builder.Entity<Enquiry>(e =>
        {
            e.ToTable("Enquiries");
            e.Property(x => x.FullName).HasMaxLength(160).IsRequired();
            e.Property(x => x.Email).HasMaxLength(180).IsRequired();
            e.Property(x => x.Status).HasMaxLength(40).IsRequired();
            e.HasOne(x => x.AssignedToUser)
             .WithMany(u => u.AssignedEnquiries)
             .HasForeignKey(x => x.AssignedToUserId)
             .OnDelete(DeleteBehavior.SetNull);
        });

        builder.Entity<Testimonial>(e =>
        {
            e.ToTable("Testimonials");
            e.Property(x => x.ClientName).HasMaxLength(150).IsRequired();
        });

        builder.Entity<WebsitePage>(e =>
        {
            e.ToTable("WebsitePages");
            e.HasIndex(x => x.PageKey).IsUnique();
            e.Property(x => x.PageKey).HasMaxLength(80).IsRequired();
        });

        builder.Entity<WebsiteSetting>(e =>
        {
            e.ToTable("WebsiteSettings");
        });

        builder.Entity<MediaFile>(e =>
        {
            e.ToTable("MediaFiles");
            e.HasOne(x => x.UploadedByUser)
             .WithMany(u => u.UploadedMedia)
             .HasForeignKey(x => x.UploadedByUserId)
             .OnDelete(DeleteBehavior.SetNull);
        });

        builder.Entity<TeamMember>(e =>
        {
            e.ToTable("TeamMembers");
            e.Property(x => x.FullName).HasMaxLength(150).IsRequired();
        });

        builder.Entity<ContactMessage>(e =>
        {
            e.ToTable("ContactMessages");
            e.Property(x => x.Name).HasMaxLength(150).IsRequired();
            e.Property(x => x.Email).HasMaxLength(180).IsRequired();
        });

        builder.Entity<Notification>(e =>
        {
            e.ToTable("Notifications");
        });

        builder.Entity<RefreshToken>(e =>
        {
            e.ToTable("RefreshTokens");
            e.HasIndex(x => x.TokenHash).IsUnique();
            e.HasOne(x => x.User)
             .WithMany(u => u.RefreshTokens)
             .HasForeignKey(x => x.UserId)
             .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<AuditLog>(e =>
        {
            e.ToTable("AuditLogs");
            e.HasOne(x => x.User)
             .WithMany(u => u.AuditLogs)
             .HasForeignKey(x => x.UserId)
             .OnDelete(DeleteBehavior.SetNull);
        });
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var now = DateTime.UtcNow;
        foreach (var entry in ChangeTracker.Entries<BaseEntity>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreatedAt = now;
                entry.Entity.UpdatedAt = now;
            }
            else if (entry.State == EntityState.Modified)
            {
                entry.Entity.UpdatedAt = now;
            }
        }
        return base.SaveChangesAsync(cancellationToken);
    }
}
