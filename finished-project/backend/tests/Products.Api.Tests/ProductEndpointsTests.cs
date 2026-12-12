using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc;
using Products.Api.Features.Products;

namespace Products.Api.Tests;

[TestClass]
public sealed class ProductEndpointsTests : IDisposable
{
    private static readonly ProductRequest ValidProduct = new("Webcam", "Video", 59.99m, 10);
    private static readonly string[] SeededNames = ["27-inch monitor", "Mechanical keyboard", "USB-C hub"];

    private readonly ProductsApiFactory _factory = new();
    private readonly HttpClient _client;

    public ProductEndpointsTests() => _client = _factory.CreateClient();

    public TestContext TestContext { get; set; } = null!;

    private CancellationToken Token => TestContext.CancellationToken;

    [TestMethod]
    public async Task GetAll_ReturnsProductsOrderedByName()
    {
        var products = await _client.GetFromJsonAsync<List<ProductResponse>>("/api/products", Token);

        Assert.IsNotNull(products);
        CollectionAssert.AreEqual(SeededNames, products.Select(p => p.Name).ToArray());
    }

    [TestMethod]
    [DataRow("monitor", 1)]
    [DataRow("Accessories", 2)]
    [DataRow("does not exist", 0)]
    public async Task GetAll_WithSearch_FiltersByNameOrCategory(string search, int expected)
    {
        var products = await _client.GetFromJsonAsync<List<ProductResponse>>(
            $"/api/products?search={Uri.EscapeDataString(search)}", Token);

        Assert.IsNotNull(products);
        Assert.HasCount(expected, products);
    }

    [TestMethod]
    public async Task GetById_ReturnsProduct()
    {
        var product = await _client.GetFromJsonAsync<ProductResponse>("/api/products/1", Token);

        Assert.AreEqual("Mechanical keyboard", product?.Name);
    }

    [TestMethod]
    public async Task Create_ReturnsCreatedWithLocation()
    {
        var response = await _client.PostAsJsonAsync("/api/products", ValidProduct, Token);

        Assert.AreEqual(HttpStatusCode.Created, response.StatusCode);
        Assert.IsNotNull(response.Headers.Location);

        var saved = await _client.GetFromJsonAsync<ProductResponse>(response.Headers.Location, Token);
        Assert.AreEqual(ValidProduct.Name, saved?.Name);
    }

    [TestMethod]
    [DataRow("", "Video", 10, 1, "Name")]
    [DataRow(" a", "Video", 10, 1, "Name")]
    [DataRow("Webcam", "V", 10, 1, "Category")]
    [DataRow("Webcam", "V ", 10, 1, "Category")]
    [DataRow("Webcam", "Video", 0, 1, "Price")]
    [DataRow("Webcam", "Video", 10, -1, "Stock")]
    public async Task Create_WithInvalidField_ReturnsValidationProblem(
        string name, string category, int price, int stock, string field)
    {
        var response = await _client.PostAsJsonAsync(
            "/api/products", new ProductRequest(name, category, price, stock), Token);

        Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode);
        var problem = await response.Content.ReadFromJsonAsync<ValidationProblemDetails>(Token);
        Assert.IsNotNull(problem);
        Assert.Contains(field, problem.Errors.Keys);
    }

    [TestMethod]
    public async Task Create_WithMoreThanTwoDecimals_ReturnsValidationProblem()
    {
        var response = await _client.PostAsJsonAsync("/api/products", ValidProduct with { Price = 1.999m }, Token);

        Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode);
        var problem = await response.Content.ReadFromJsonAsync<ValidationProblemDetails>(Token);
        Assert.IsNotNull(problem);
        Assert.Contains("Price", problem.Errors.Keys);
    }

    [TestMethod]
    public async Task Update_ChangesProduct()
    {
        var response = await _client.PutAsJsonAsync("/api/products/1", ValidProduct, Token);

        Assert.AreEqual(HttpStatusCode.NoContent, response.StatusCode);
        var saved = await _client.GetFromJsonAsync<ProductResponse>("/api/products/1", Token);
        Assert.AreEqual(ValidProduct.Price, saved?.Price);
    }

    [TestMethod]
    public async Task Update_WithInvalidField_ReturnsBadRequest()
    {
        var response = await _client.PutAsJsonAsync("/api/products/1", ValidProduct with { Price = 0 }, Token);

        Assert.AreEqual(HttpStatusCode.BadRequest, response.StatusCode);
        var problem = await response.Content.ReadFromJsonAsync<ValidationProblemDetails>(Token);
        Assert.IsNotNull(problem);
        Assert.Contains("Price", problem.Errors.Keys);
    }

    [TestMethod]
    public async Task Delete_RemovesProduct()
    {
        var response = await _client.DeleteAsync("/api/products/1", Token);

        Assert.AreEqual(HttpStatusCode.NoContent, response.StatusCode);
        using var lookup = await _client.GetAsync("/api/products/1", Token);
        Assert.AreEqual(HttpStatusCode.NotFound, lookup.StatusCode);
    }

    [TestMethod]
    [DataRow("GET")]
    [DataRow("PUT")]
    [DataRow("DELETE")]
    public async Task UnknownId_ReturnsNotFound(string method)
    {
        using var request = new HttpRequestMessage(new HttpMethod(method), "/api/products/9999");
        if (method == "PUT")
        {
            request.Content = JsonContent.Create(ValidProduct);
        }

        var response = await _client.SendAsync(request, Token);

        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
    }

    public void Dispose()
    {
        _client.Dispose();
        _factory.Dispose();
    }
}
