using Microsoft.Extensions.Caching.Memory;

namespace TessuxDigital.Api.Services;

public class PublicCacheService
{
    private readonly IMemoryCache _cache;

    public const string ProjectsKey = "public_projects";
    public const string ServicesKey = "public_services";
    public const string TestimonialsKey = "public_testimonials";
    public const string WebsiteContentKey = "public_website_content";

    public PublicCacheService(IMemoryCache cache)
    {
        _cache = cache;
    }

    public async Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory, int minutes = 10)
    {
        return await _cache.GetOrCreateAsync(key, async entry =>
        {
            entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(minutes);
            return await factory();
        });
    }

    public void Invalidate(params string[] keys)
    {
        foreach (var key in keys)
        {
            _cache.Remove(key);
        }
    }

    public void InvalidateAllPublic()
    {
        Invalidate(ProjectsKey, ServicesKey, TestimonialsKey, WebsiteContentKey);
    }
}
