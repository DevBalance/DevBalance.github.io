import { test, expect } from "@playwright/test";

test("navigation lands on expanded content below the header", async ({
  page,
}, info) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [id, label] of [
    ["services", "Services"],
    ["team", "Team"],
    ["omnidoc", "Products"],
  ]) {
    if (info.project.name === "mobile")
      await page.getByRole("button", { name: "Open navigation" }).click();
    const nav = page.getByRole("navigation", {
      name:
        info.project.name === "mobile"
          ? "Mobile navigation"
          : "Main navigation",
      exact: true,
    });
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect
      .poll(() =>
        page
          .locator("#" + id)
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top - 120)),
      )
      .toBeLessThan(3);
    const content = page
      .locator(id === "omnidoc" ? ".product-stage" : `#${id} > article`)
      .first();
    await expect
      .poll(() =>
        content.evaluate(
          (el) => new DOMMatrix(getComputedStyle(el).transform).a,
        ),
      )
      .toBeCloseTo(1, 2);
    await expect
      .poll(() =>
        content.evaluate(
          (el) => new DOMMatrix(getComputedStyle(el).transform).m41,
        ),
      )
      .toBe(0);
  }
});

test("product images change only through the ordered tabs", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const image = page.locator(".product-screenshot");
  await expect(page.locator(".shot-tabs .title-3")).toHaveText([
    "Your workspace",
    "Answer with sources",
    "Document search",
  ]);
  await expect(
    page.locator(".stage-bar button, .product-stage button, dialog"),
  ).toHaveCount(0);
  await expect(image).toHaveAttribute("src", "/screenshots/workspace-en.png");
  for (const [label, file] of [
    ["Your workspace", "workspace"],
    ["Answer with sources", "answers"],
    ["Document search", "search"],
  ]) {
    await page.getByRole("button", { name: new RegExp(label) }).click();
    await image.evaluate((el) => el.decode());
    await page.clock.fastForward(18000);
    await expect(image).toHaveAttribute(
      "src",
      "/screenshots/" + file + "-en.png",
    );
  }
});
