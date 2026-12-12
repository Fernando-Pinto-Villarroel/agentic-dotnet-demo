namespace Products.Api.Data;

public sealed class Product
{
    public int Id { get; init; }
    public required string Name { get; set; }
    public required string Category { get; set; }
    public decimal Price { get; set; }
    public int Stock { get; set; }
}
