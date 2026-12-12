using System.Text.RegularExpressions;

namespace TessuxDigital.Api.Services;

public class MediaStorageService
{
    private readonly IWebHostEnvironment _env;
    private readonly IConfiguration _config;

    private static readonly Dictionary<string, string[]> AllowedSignatures = new(StringComparer.OrdinalIgnoreCase)
    {
        [".jpg"] = new[] { "image/jpeg" },
        [".jpeg"] = new[] { "image/jpeg" },
        [".png"] = new[] { "image/png" },
        [".webp"] = new[] { "image/webp" },
        [".svg"] = new[] { "image/svg+xml" },
    };

    public MediaStorageService(IWebHostEnvironment env, IConfiguration config)
    {
        _env = env;
        _config = config;
    }

    public async Task<(string StoredFileName, string RelativeUrl, string ContentType, long SizeBytes)> SaveImageAsync(
        IFormFile file,
        string folder = "general"
    )
    {
        if (file == null || file.Length == 0)
            throw new InvalidOperationException("No file provided.");

        var maxBytes = long.TryParse(_config["Media:MaxFileSizeBytes"], out var m) ? m : 5_242_880;
        if (file.Length > maxBytes)
            throw new InvalidOperationException($"File size exceeds limit of {maxBytes / (1024 * 1024)} MB.");

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!AllowedSignatures.TryGetValue(ext, out var validMimeTypes))
            throw new InvalidOperationException("Only .jpg, .jpeg, .png, .webp, and .svg files are allowed.");

        if (!validMimeTypes.Contains(file.ContentType, StringComparer.OrdinalIgnoreCase))
            throw new InvalidOperationException("Invalid MIME type for uploaded image.");

        // Validate magic bytes for raster formats
        using var stream = file.OpenReadStream();
        var header = new byte[12];
        var bytesRead = await stream.ReadAsync(header.AsMemory(0, header.Length));
        if (!IsValidImageHeader(ext, header, bytesRead))
            throw new InvalidOperationException("File signature does not match image format.");

        stream.Position = 0;

        var safeFolder = Regex.Replace(folder.ToLowerInvariant(), @"[^a-z0-9_-]", "");
        if (string.IsNullOrWhiteSpace(safeFolder)) safeFolder = "general";

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var uploadDir = Path.Combine(webRoot, "uploads", safeFolder);
        Directory.CreateDirectory(uploadDir);

        var storedName = $"{Guid.NewGuid():N}{ext}";
        var fullPath = Path.Combine(uploadDir, storedName);

        await using (var fs = new FileStream(fullPath, FileMode.CreateNew))
        {
            await stream.CopyToAsync(fs);
        }

        return (storedName, $"/uploads/{safeFolder}/{storedName}", file.ContentType, file.Length);
    }

    public void DeletePhysicalFile(string relativeUrl)
    {
        if (string.IsNullOrWhiteSpace(relativeUrl) || !relativeUrl.StartsWith("/uploads/", StringComparison.OrdinalIgnoreCase))
            return;

        var webRoot = _env.WebRootPath ?? Path.Combine(_env.ContentRootPath, "wwwroot");
        var cleanPath = relativeUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
        var fullPath = Path.GetFullPath(Path.Combine(webRoot, cleanPath));
        var uploadsRoot = Path.GetFullPath(Path.Combine(webRoot, "uploads"));

        if (fullPath.StartsWith(uploadsRoot, StringComparison.OrdinalIgnoreCase) && File.Exists(fullPath))
        {
            File.Delete(fullPath);
        }
    }

    private static bool IsValidImageHeader(string ext, byte[] h, int len)
    {
        if (len < 4) return false;
        return ext switch
        {
            ".png" => h[0] == 0x89 && h[1] == 0x50 && h[2] == 0x4E && h[3] == 0x47,
            ".jpg" or ".jpeg" => h[0] == 0xFF && h[1] == 0xD8 && h[2] == 0xFF,
            ".webp" => len >= 12 && h[0] == 0x52 && h[1] == 0x49 && h[2] == 0x46 && h[3] == 0x46
                       && h[8] == 0x57 && h[9] == 0x45 && h[10] == 0x42 && h[11] == 0x50,
            ".svg" => true,
            _ => false
        };
    }
}
