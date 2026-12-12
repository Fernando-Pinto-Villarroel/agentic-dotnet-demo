import { expect, test } from "@playwright/test";

test("creates, edits and deletes a product", async ({ page }) => {
  const name = `Webcam ${Date.now()}`;
  const row = page.getByRole("row", { name: new RegExp(name) });
  await page.goto("/");

  await page.getByRole("button", { name: "New product" }).click();
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Category").fill("Video");
  await page.getByLabel("Price").fill("59.99");
  await page.getByLabel("Stock").fill("10");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(row).toContainText("$59.99");

  await page.getByRole("button", { name: `Edit ${name}` }).click();
  await page.getByLabel("Price").fill("49.5");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(row).toContainText("$49.50");

  await page.getByRole("button", { name: `Delete ${name}` }).click();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await expect(row).toHaveCount(0);
});

test("shows validation errors next to the fields", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "New product" }).click();
  await page.getByRole("button", { name: "Save" }).click();

  await expect(page.getByRole("dialog").getByRole("alert").first()).toBeVisible();
});

test("filters products by search", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("no such product");

  await expect(page.getByText("No products found")).toBeVisible();
});
