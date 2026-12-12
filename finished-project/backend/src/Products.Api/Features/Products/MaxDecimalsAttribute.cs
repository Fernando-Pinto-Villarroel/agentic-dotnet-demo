using System.ComponentModel.DataAnnotations;

namespace Products.Api.Features.Products;

// Rejects extra decimals, because SQL Server would round them without telling the caller.
[AttributeUsage(AttributeTargets.Property | AttributeTargets.Parameter)]
public sealed class MaxDecimalsAttribute(int decimals)
    : ValidationAttribute($"The field {{0}} must have at most {decimals} decimal places.")
{
    public int Decimals { get; } = decimals;

    public override bool IsValid(object? value) =>
        value is not decimal number || decimal.Round(number, Decimals) == number;
}
