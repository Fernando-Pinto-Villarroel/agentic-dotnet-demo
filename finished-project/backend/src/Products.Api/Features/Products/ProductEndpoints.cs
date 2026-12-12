using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using Products.Api.Data;

namespace Products.Api.Features.Products;

public static partial class ProductEndpoints
{
    public static IEndpointRouteBuilder MapProductEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/products").WithTags("Products");

        group.MapGet("/", GetAllAsync).WithName("GetProducts");
        group.MapGet("/{id:int}", GetByIdAsync).WithName("GetProductById");
        group.MapPost("/", CreateAsync).WithName("CreateProduct").ProducesValidationProblem();
        group.MapPut("/{id:int}", UpdateAsync).WithName("UpdateProduct").ProducesValidationProblem();
        group.MapDelete("/{id:int}", DeleteAsync).WithName("DeleteProduct");

        return app;
    }

    private static async Task<Ok<List<ProductResponse>>> GetAllAsync(
        ProductsDbContext db, CancellationToken cancellationToken, string? search = null)
    {
        // Read-only query: no change tracking, and only the columns we return.
        var query = db.Products.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(search))
        {
            // EF Core sends the search text as a SQL parameter.
            var term = search.Trim();
            query = query.Where(p => p.Name.Contains(term) || p.Category.Contains(term));
        }

        var products = await query
            .OrderBy(p => p.Name)
            .Select(p => new ProductResponse(p.Id, p.Name, p.Category, p.Price, p.Stock))
            .ToListAsync(cancellationToken);

        return TypedResults.Ok(products);
    }

    private static async Task<Results<Ok<ProductResponse>, NotFound>> GetByIdAsync(
        int id, ProductsDbContext db, CancellationToken cancellationToken)
    {
        var product = await db.Products
            .AsNoTracking()
            .Where(p => p.Id == id)
            .Select(p => new ProductResponse(p.Id, p.Name, p.Category, p.Price, p.Stock))
            .SingleOrDefaultAsync(cancellationToken);

        return product is null ? TypedResults.NotFound() : TypedResults.Ok(product);
    }

    private static async Task<CreatedAtRoute<ProductResponse>> CreateAsync(
        ProductRequest request, ProductsDbContext db, ILogger<Product> logger, CancellationToken cancellationToken)
    {
        var product = new Product
        {
            Name = request.Name.Trim(),
            Category = request.Category.Trim(),
            Price = request.Price,
            Stock = request.Stock,
        };

        db.Products.Add(product);
        await db.SaveChangesAsync(cancellationToken);
        LogProductCreated(logger, product.Id);

        var response = new ProductResponse(product.Id, product.Name, product.Category, product.Price, product.Stock);
        return TypedResults.CreatedAtRoute(response, "GetProductById", new { id = product.Id });
    }

    private static async Task<Results<NoContent, NotFound>> UpdateAsync(
        int id, ProductRequest request, ProductsDbContext db, CancellationToken cancellationToken)
    {
        var product = await db.Products.SingleOrDefaultAsync(p => p.Id == id, cancellationToken);
        if (product is null)
        {
            return TypedResults.NotFound();
        }

        product.Name = request.Name.Trim();
        product.Category = request.Category.Trim();
        product.Price = request.Price;
        product.Stock = request.Stock;
        await db.SaveChangesAsync(cancellationToken);

        return TypedResults.NoContent();
    }

    private static async Task<Results<NoContent, NotFound>> DeleteAsync(
        int id, ProductsDbContext db, CancellationToken cancellationToken)
    {
        var deleted = await db.Products.Where(p => p.Id == id).ExecuteDeleteAsync(cancellationToken);
        return deleted == 0 ? TypedResults.NotFound() : TypedResults.NoContent();
    }

    [LoggerMessage(Level = LogLevel.Information, Message = "Product {ProductId} created")]
    private static partial void LogProductCreated(ILogger logger, int productId);
}
