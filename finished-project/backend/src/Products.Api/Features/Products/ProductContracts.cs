using System.ComponentModel.DataAnnotations;

namespace Products.Api.Features.Products;

public sealed record ProductResponse(int Id, string Name, string Category, decimal Price, int Stock);

public sealed record ProductRequest(
    [Required, StringLength(100, MinimumLength = 2), RegularExpression(ProductRequest.TrimmedText, ErrorMessage = ProductRequest.TrimmedTextError)] string Name,
    [Required, StringLength(50, MinimumLength = 2), RegularExpression(ProductRequest.TrimmedText, ErrorMessage = ProductRequest.TrimmedTextError)] string Category,
    [Range(typeof(decimal), "0.01", "1000000", ParseLimitsInInvariantCulture = true, ConvertValueInInvariantCulture = true), MaxDecimals(2)] decimal Price,
    [Range(0, int.MaxValue)] int Stock)
{
    // Spaces at the start and the end are removed on save, so they do not count.
    private const string TrimmedText = @"\s*\S.*\S\s*";
    private const string TrimmedTextError = "The field {0} must have at least 2 characters without counting spaces around it.";
}
