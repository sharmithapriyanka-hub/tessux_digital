using System.Text.Json;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TessuxDigital.Api.Models;

namespace TessuxDigital.Api.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(IServiceProvider services, IConfiguration config)
    {
        using var scope = services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<AdminUser>>();
        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<ApplicationRole>>();
        var env = scope.ServiceProvider.GetRequiredService<IHostEnvironment>();

        if (db.Database.IsSqlite())
        {
            await db.Database.EnsureCreatedAsync();
        }
        else
        {
            await db.Database.MigrateAsync();
        }

        // Seed Roles
        var roles = new[]
        {
            new ApplicationRole { Name = "Admin", Description = "Full system administrator access" },
            new ApplicationRole { Name = "Staff", Description = "Content, projects, services, and enquiry operations" }
        };

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role.Name!))
            {
                await roleManager.CreateAsync(role);
            }
        }

        // Seed Initial Admin User (require explicit SeedAdmin config/env in Production; allow dev defaults locally)
        var adminEmail = config["SeedAdmin:Email"] ?? (env.IsDevelopment() ? "admin@tessuxdigital.com" : null);
        var adminPassword = config["SeedAdmin:Password"] ?? (env.IsDevelopment() ? "TessuxAdmin@2026!" : null);
        var adminName = config["SeedAdmin:FullName"] ?? "Tessux Administrator";

        if (!string.IsNullOrWhiteSpace(adminEmail) && !string.IsNullOrWhiteSpace(adminPassword)
            && await userManager.FindByEmailAsync(adminEmail) == null)
        {
            var admin = new AdminUser
            {
                UserName = adminEmail,
                Email = adminEmail,
                FullName = adminName,
                JobTitle = "Managing Director",
                EmailConfirmed = true,
                IsActive = true,
            };
            var result = await userManager.CreateAsync(admin, adminPassword);
            if (result.Succeeded)
            {
                await userManager.AddToRoleAsync(admin, "Admin");
            }
        }

        // Seed Staff demo account in Development only
        if (env.IsDevelopment())
        {
            var staffEmail = "staff@tessuxdigital.com";
            if (await userManager.FindByEmailAsync(staffEmail) == null)
            {
                var staff = new AdminUser
                {
                    UserName = staffEmail,
                    Email = staffEmail,
                    FullName = "Tessux Operations Staff",
                    JobTitle = "Project Coordinator",
                    EmailConfirmed = true,
                    IsActive = true,
                };
                var result = await userManager.CreateAsync(staff, "TessuxStaff@2026!");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(staff, "Staff");
                }
            }
        }

        // Seed Genuine Website Settings
        if (!await db.WebsiteSettings.AnyAsync())
        {
            db.WebsiteSettings.Add(new WebsiteSetting
            {
                BrandName = "Tessux Digital",
                LegalName = "Tessux Digital Private Limited",
                Email = "tessuxdigital@gmail.com",
                Phone = "+91 6383258945",
                Location = "Coimbatore, Tamil Nadu, India",
                LogoUrl = "/assets/images/logo.png",
                LinkedInUrl = "https://www.linkedin.com/company/tessux-digital/",
                InstagramUrl = "https://www.instagram.com/tessux_digital/",
                BusinessHoursJson = JsonSerializer.Serialize(new[]
                {
                    new { day = "Mon – Fri", hours = "9:00 AM – 6:00 PM" },
                    new { day = "Saturday", hours = "10:00 AM – 4:00 PM" },
                    new { day = "Sunday", hours = "Closed" }
                }),
                FooterDescription = "Coimbatore technology and digital growth agency building websites, POS billing systems, and growth campaigns.",
                FooterCopyright = "© 2026 Tessux Digital Private Limited. All Rights Reserved.",
                SeoDefaultTitle = "Tessux Digital | Web Development, POS Billing & Digital Growth Agency in Coimbatore",
                SeoDefaultDescription = "Tessux Digital Private Limited is a technology and digital growth company based in Coimbatore, delivering websites, e-commerce, POS and GST billing software, custom software, mobile apps, AI automation, SEO, and performance marketing.",
                MaintenanceMode = false,
            });
        }

        // Seed Genuine Projects
        if (!await db.Projects.AnyAsync())
        {
            db.Projects.AddRange(
                new Project
                {
                    Title = "Gayathri Collections",
                    Slug = "gayathri-collections",
                    Category = "E-commerce",
                    ClientFocus = "D2C Fashion",
                    ShortDescription = "Fashion storefront with collection storytelling and a clear shop journey.",
                    Summary = "Mobile-first women's wear e-commerce storefront featuring curated collections and clean product discovery.",
                    ImageUrl = "/assets/images/portfolio/g3collections.png",
                    LiveUrl = "https://g3collections.com/",
                    DeliverablesJson = JsonSerializer.Serialize(new[] { "Storefront UI/UX", "E-commerce Build", "Responsive Design" }),
                    IsFeatured = true,
                    IsPublished = true,
                    DisplayOrder = 1,
                },
                new Project
                {
                    Title = "Swarvinn Foods",
                    Slug = "swarvinn-foods",
                    Category = "B2B Export",
                    ClientFocus = "UK Wholesale Export",
                    ShortDescription = "India-to-UK wholesale grocery site built for B2B import enquiries.",
                    Summary = "International trade presence connecting Tamil Nadu food exports with UK supermarkets and wholesale distributors.",
                    ImageUrl = "/assets/images/portfolio/swarvinnfoods.png",
                    LiveUrl = "https://swarvinnfoods.co.uk/",
                    DeliverablesJson = JsonSerializer.Serialize(new[] { "Corporate Brand Site", "B2B Enquiry Flow", "Product Catalog" }),
                    IsFeatured = true,
                    IsPublished = true,
                    DisplayOrder = 2,
                },
                new Project
                {
                    Title = "AmmaChekku",
                    Slug = "ammachekku",
                    Category = "E-commerce",
                    ClientFocus = "Consumer Brand",
                    ShortDescription = "Cold-pressed oils D2C store with rich product visuals and offer flows.",
                    Summary = "Direct-to-consumer storefront for traditional cold-pressed oils with promotional bundles and streamlined ordering.",
                    ImageUrl = "/assets/images/portfolio/ammachekku.png",
                    LiveUrl = "https://ammachekku.com/",
                    DeliverablesJson = JsonSerializer.Serialize(new[] { "D2C E-commerce", "Offer Integration", "Shop Flows" }),
                    IsFeatured = true,
                    IsPublished = true,
                    DisplayOrder = 3,
                },
                new Project
                {
                    Title = "WayForward Group",
                    Slug = "wayforward-group",
                    Category = "Multi-brand Site",
                    ClientFocus = "CA & Advisory Group",
                    ShortDescription = "Consulting-led group portal with clear service paths across Tamil Nadu.",
                    Summary = "Multi-division corporate site uniting consulting, academy, and regional centre services in one intuitive architecture.",
                    ImageUrl = "/assets/images/portfolio/wayforward.png",
                    LiveUrl = "https://wayforward-ten.vercel.app/",
                    DeliverablesJson = JsonSerializer.Serialize(new[] { "Corporate Web Design", "Lead Capture", "Performance Tuning" }),
                    IsFeatured = true,
                    IsPublished = true,
                    DisplayOrder = 4,
                }
            );
        }

        // Seed Genuine Core Services
        if (!await db.Services.AnyAsync())
        {
            var initialServices = new[]
            {
                new ServiceItem { Title = "Website Development", Slug = "website-development", Eyebrow = "Development", Category = "Engineering", Headline = "Business Websites Built for Speed, Trust, and Growth", Description = "Fast, responsive corporate websites built for speed, SEO, and conversions.", IconName = "Globe", ImageUrl = "/assets/images/service-webdev.png", PointsJson = JsonSerializer.Serialize(new[] { "Custom responsive websites aligned to your brand", "SEO-ready structure, analytics, and form integrations", "Performance, accessibility, and mobile-first delivery" }), TagsJson = JsonSerializer.Serialize(new[] { "React", "JavaScript", "PHP", "WordPress" }), DisplayOrder = 1, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "E-commerce Development", Slug = "ecommerce-development", Eyebrow = "Development", Category = "Engineering", Headline = "Online Stores Built to Sell and Scale", Description = "Online storefronts with seamless checkout, Razorpay/Stripe, and inventory tools.", IconName = "ShoppingBag", ImageUrl = "/assets/images/service-ecommerce.png", PointsJson = JsonSerializer.Serialize(new[] { "Storefront UX designed for browsing and buying", "Payment, shipping, and inventory integrations", "Admin workflows for products and offers" }), TagsJson = JsonSerializer.Serialize(new[] { "React", "WooCommerce", "Razorpay", "Stripe" }), DisplayOrder = 2, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "Mobile App Development", Slug = "mobile-app-development", Eyebrow = "Development", Category = "Engineering", Headline = "Mobile Apps That Feel Fast and Stay Useful", Description = "Android and cross-platform apps with intuitive UX and reliable APIs.", IconName = "Smartphone", ImageUrl = "/assets/images/service-uiux.png", PointsJson = JsonSerializer.Serialize(new[] { "UX-led app flows for customer or internal use", "Cross-platform or native-ready delivery", "Backend/API integration and store support" }), TagsJson = JsonSerializer.Serialize(new[] { "React Native", "Flutter", "Android", "APIs" }), DisplayOrder = 3, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "POS & Billing Software", Slug = "pos-billing-software", Eyebrow = "Software", Category = "Software", Headline = "GST-Ready POS and Billing Software Built for Daily Operations", Description = "GST-ready POS billing with stock control and multi-outlet reporting.", IconName = "Receipt", ImageUrl = "/assets/images/service-ecommerce.png", PointsJson = JsonSerializer.Serialize(new[] { "Quick billing, barcode, and receipt workflows", "GST-ready invoices and inventory tracking", "Multi-outlet access with staff permissions" }), TagsJson = JsonSerializer.Serialize(new[] { "React", "PHP", "MySQL", "GST Billing" }), DisplayOrder = 4, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "Custom Software Development", Slug = "custom-software-development", Eyebrow = "Software", Category = "Software", Headline = "Software Shaped Around Your Operations", Description = "Bespoke portals, CRM, and ERP systems tailored to your business workflows.", IconName = "Code2", ImageUrl = "/assets/images/service-saas.png", PointsJson = JsonSerializer.Serialize(new[] { "Discovery workshops to map real workflows", "Modular architecture for long-term scale", "Integrations with existing tools" }), TagsJson = JsonSerializer.Serialize(new[] { ".NET", "React", "Node.js", "SQL Server" }), DisplayOrder = 5, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "UI/UX Design", Slug = "uiux", Eyebrow = "Design", Category = "Design & AI", Headline = "Interfaces People Understand Instantly", Description = "Research-backed wireframes, design systems, and Figma prototypes.", IconName = "Layers", ImageUrl = "/assets/images/service-uiux.png", PointsJson = JsonSerializer.Serialize(new[] { "Research-backed wireframes and flows", "High-fidelity UI systems", "Developer-ready Figma handoff" }), TagsJson = JsonSerializer.Serialize(new[] { "Figma", "Design Systems", "Prototypes" }), DisplayOrder = 6, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "AI Integration & Automation", Slug = "ai-integration", Eyebrow = "AI & Automation", Category = "Design & AI", Headline = "Practical AI Features That Save Time", Description = "Practical AI assistants, WhatsApp workflows, and smart lead routing.", IconName = "BrainCircuit", ImageUrl = "/assets/images/service-branding.png", PointsJson = JsonSerializer.Serialize(new[] { "Use-case discovery for measurable savings", "Support & lead qualification assistants", "Human-in-the-loop guardrails" }), TagsJson = JsonSerializer.Serialize(new[] { "OpenAI", "APIs", "WhatsApp", "Automation" }), DisplayOrder = 7, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "SEO & Digital Marketing", Slug = "seo", Eyebrow = "Digital Marketing", Category = "Growth", Headline = "SEO Built for Qualified Traffic and Compounding Growth", Description = "Technical SEO, content architecture, and Local SEO for organic growth.", IconName = "TrendingUp", ImageUrl = "/assets/images/service-seo.png", PointsJson = JsonSerializer.Serialize(new[] { "Technical SEO audits and prioritized fixes", "Keyword and page architecture planning", "Monthly ranking and traffic reporting" }), TagsJson = JsonSerializer.Serialize(new[] { "Technical SEO", "Search Console", "Local SEO" }), DisplayOrder = 8, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "Google Ads & Meta Ads", Slug = "google-ads", Eyebrow = "Digital Marketing", Category = "Growth", Headline = "Google & Meta Ads Managed for Intent-Rich Leads", Description = "Intent-driven search and social ad campaigns tracked for measurable ROI.", IconName = "Target", ImageUrl = "/assets/images/service-digital-marketing.png", PointsJson = JsonSerializer.Serialize(new[] { "Tight keyword and audience control", "Creative testing frameworks", "End-to-end conversion tracking" }), TagsJson = JsonSerializer.Serialize(new[] { "Google Ads", "Meta Ads", "Conversion Tracking" }), DisplayOrder = 9, IsFeatured = true, IsPublished = true },
                new ServiceItem { Title = "Business Growth Solutions", Slug = "digital-marketing-strategy", Eyebrow = "Growth Strategy", Category = "Growth", Headline = "A Clear Marketing Plan Before You Spend", Description = "Conversion optimization, analytics, and 90-day revenue roadmaps.", IconName = "Compass", ImageUrl = "/assets/images/service-digital-marketing.png", PointsJson = JsonSerializer.Serialize(new[] { "Channel and audience prioritization", "Positioning and offer recommendations", "90-day execution roadmaps" }), TagsJson = JsonSerializer.Serialize(new[] { "CRO", "GA4", "Roadmaps" }), DisplayOrder = 10, IsFeatured = true, IsPublished = true },
            };
            db.Services.AddRange(initialServices);
        }

        // Seed Genuine Clients
        if (!await db.Clients.AnyAsync())
        {
            db.Clients.AddRange(
                new Client { CompanyName = "Gayathri Collections", ContactPerson = "Storefront Team", Email = "contact@g3collections.com", Phone = "+91 6383258945", Industry = "Fashion & Apparel", Website = "https://g3collections.com/", Status = "Active", IsActive = true },
                new Client { CompanyName = "Swarvinn Impex Ltd", ContactPerson = "Export Desk", Email = "trade@swarvinnfoods.co.uk", Phone = "+91 6383258945", Industry = "B2B Food Export", Website = "https://swarvinnfoods.co.uk/", Status = "Active", IsActive = true },
                new Client { CompanyName = "AmmaChekku", ContactPerson = "Brand Operations", Email = "care@ammachekku.com", Phone = "+91 6383258945", Industry = "Consumer FMCG", Website = "https://ammachekku.com/", Status = "Active", IsActive = true },
                new Client { CompanyName = "WayForward Group", ContactPerson = "Advisory Desk", Email = "office@wayforward.co.in", Phone = "+91 6383258945", Industry = "Consulting & Tax", Website = "https://wayforward-ten.vercel.app/", Status = "Active", IsActive = true }
            );
        }

        // Seed Website Pages Content
        if (!await db.WebsitePages.AnyAsync())
        {
            db.WebsitePages.AddRange(
                new WebsitePage
                {
                    PageKey = "home",
                    Title = "Homepage",
                    HeroEyebrow = "YOUR DIGITAL GROWTH PARTNER",
                    HeroHeadline = "Transforming Ideas Into Powerful Digital Experiences.",
                    HeroSubheadline = "We design, develop, and deliver innovative digital solutions that help businesses grow, connect, and succeed in a digital-first world.",
                    BodyJson = JsonSerializer.Serialize(new
                    {
                        aboutHeading = "Technology That Moves Your Business Forward.",
                        aboutDescription = "Tessux Digital is a technology and digital growth company based in Coimbatore, helping startups and businesses transform their ideas into powerful digital solutions.",
                        vision = "Empowering startups and businesses across India with enterprise-grade technology, thoughtful design, and measurable growth under one team.",
                        mission = "Build digital systems that make growth measurable—focusing on conversion clarity, reliable operations, and compounding ROI beyond launch.",
                        approach = "Strategy, UI/UX, engineering, and marketing work as one connected unit—eliminating handoff gaps with weekly demos and ongoing care.",
                        servicesHeading = "Everything You Need to Grow Digitally.",
                        portfolioHeading = "Selected Work. Real Digital Experiences.",
                        contactHeading = "Let's Build Something Exceptional Together."
                    }),
                    SeoTitle = "Tessux Digital | Web Development, POS Billing & Digital Growth Agency in Coimbatore",
                    SeoDescription = "Tessux Digital Private Limited is a technology and digital growth company based in Coimbatore, delivering websites, e-commerce, POS and GST billing software, custom software, mobile apps, AI automation, SEO, and performance marketing.",
                    IsPublished = true,
                },
                new WebsitePage
                {
                    PageKey = "faqs",
                    Title = "Frequently Asked Questions",
                    HeroEyebrow = "FAQ",
                    HeroHeadline = "Common Questions.",
                    HeroSubheadline = "Clear answers on services, pricing, timelines, and post-launch support.",
                    BodyJson = JsonSerializer.Serialize(new[]
                    {
                        new { question = "What services does Tessux Digital provide?", answer = "We deliver website and web app development, e-commerce, WordPress, custom software, POS and GST billing software, mobile apps, UI/UX, AI automation, SEO, Google Ads, Meta Ads, and ongoing maintenance." },
                        new { question = "How much does a website cost?", answer = "Projects are scoped after a short discovery call based on pages, features, and integrations. Payments are split across clear milestones tied to deliverables." },
                        new { question = "How long does website development take?", answer = "Most business websites launch in 3–6 weeks depending on scope and content readiness. Custom apps and e-commerce builds follow a milestone schedule shared during discovery." },
                        new { question = "Do you develop e-commerce websites?", answer = "Yes. We build conversion-focused online stores with product discovery, Razorpay or Stripe checkout, shipping rules, and easy catalog management." },
                        new { question = "Can you redesign an existing website?", answer = "Yes. We audit your existing site's UX, speed, and SEO, then execute a clean redesign or phased upgrade without losing search equity." },
                        new { question = "Do you provide support after launch?", answer = "Yes. We offer website maintenance, cloud/VPS monitoring, updates, and monthly SEO or ad optimization retainers after go-live." }
                    }),
                    SeoTitle = "FAQs | Tessux Digital Coimbatore",
                    SeoDescription = "Answers to common questions about Tessux Digital website development, POS billing, pricing, timelines, and support.",
                    IsPublished = true,
                }
            );
        }

        // Seed Team Members
        if (!await db.TeamMembers.AnyAsync())
        {
            db.TeamMembers.AddRange(
                new TeamMember { FullName = "Engineering & Architecture Team", RoleTitle = "Full-Stack & POS Systems", Department = "Engineering", Email = "tessuxdigital@gmail.com", PhotoUrl = "/assets/images/people-team-meeting.png", Bio = "Coimbatore software engineers building React, .NET, PHP, and GST-ready POS billing systems.", IsActive = true, DisplayOrder = 1 },
                new TeamMember { FullName = "Product & UI/UX Studio", RoleTitle = "Design Systems & Prototyping", Department = "Design", Email = "tessuxdigital@gmail.com", PhotoUrl = "/assets/images/people-design-collab.png", Bio = "UX researchers and interface designers crafting high-conversion web and mobile products.", IsActive = true, DisplayOrder = 2 },
                new TeamMember { FullName = "Digital Growth Unit", RoleTitle = "SEO, Google Ads & Meta Ads", Department = "Marketing", Email = "tessuxdigital@gmail.com", PhotoUrl = "/assets/images/people-strategy.png", Bio = "Performance marketers focused on qualified enquiries, CRO, and measurable ROI.", IsActive = true, DisplayOrder = 3 }
            );
        }

        await db.SaveChangesAsync();
    }
}
