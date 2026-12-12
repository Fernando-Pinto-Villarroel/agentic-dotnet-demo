using Microsoft.EntityFrameworkCore;

namespace Products.Api.Data;

public sealed class ProductsDbContext(DbContextOptions<ProductsDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>(product =>
        {
            product.Property(p => p.Name).HasMaxLength(100);
            product.Property(p => p.Category).HasMaxLength(50);
            product.Property(p => p.Price).HasPrecision(18, 2);
            product.HasIndex(p => p.Name);

            product.HasData(
                new Product { Id = 1, Name = "Mechanical keyboard", Category = "Accessories", Price = 89.90m, Stock = 25 },
                new Product { Id = 2, Name = "27-inch monitor", Category = "Displays", Price = 249.00m, Stock = 12 },
                new Product { Id = 3, Name = "USB-C hub", Category = "Accessories", Price = 39.50m, Stock = 60 });
        });
    }
}
