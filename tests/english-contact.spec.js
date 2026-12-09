import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { load } from "cheerio";
import fs from "node:fs";

test("English pages, three services, product order and contact disclosure", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#portfolio")).toHaveCount(0);
  await expect(page.locator('a[href$="#portfolio"]')).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator(".service")).toHaveCount(3);
  expect(
    await page
      .locator(".testimonials")
      .evaluate((el) =>
        Boolean(
          el.compareDocumentPosition(
            document.querySelector(".product-section"),
          ) & Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ),
  ).toBe(true);
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Show email", exact: true }).click();
  await expect(page.locator("#contact-email a")).toHaveAttribute(
    "href",
    "mailto:roman.kalous@devbal.com",
  );
  await page.getByRole("button", { name: "Show phone", exact: true }).click();
  await expect(page.locator("#contact-phone a")).toHaveAttribute(
    "href",
    "tel:+420605534011",
  );
  expect(
    (
      await new AxeBuilder({ page })
        .include("#contact")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await expect(page.locator("body")).not.toContainText(
    /Naše služby|Přejít na|Průvodce|Náš tým/,
  );
  const text = await page.locator("body").innerText();
  expect(text.replaceAll("omnidoc.devbal.com", "")).not.toMatch(
    /omnidoc(?!\.)/i,
  );
  for (const file of [
    "index.html",
    ...fs
      .readdirSync("dist/assets")
      .filter((f) => f.endsWith(".js"))
      .map((f) => "assets/" + f),
  ]) {
    const source = fs.readFileSync("dist/" + file, "utf8");
    expect(source).not.toContain("roman.kalous@devbal.com");
    expect(source).not.toContain("605534011");
    expect(source).not.toContain("605 534 011");
  }
  for (const route of [
    "/omniDoc.html",
    "/omniDoc-how-to-FE-EN.html",
    "/404.html",
  ]) {
    const response = await page.request.get(route);
    expect(response.ok()).toBe(true);
    const $ = load(await response.text());
    expect($("html").attr("lang")).toBe("en");
    expect($("body").text()).not.toMatch(
      /Potřebujete|Průvodce|Zpět na|Napište|Naše|Kontakt|Dohledané/,
    );
    for (const img of $("img").toArray()) {
      expect(
        (
          await page.request.get(
            new URL($(img).attr("src"), response.url()).href,
          )
        ).ok(),
      ).toBe(true);
    }
  }
  await page.goto("/omniDoc-how-to-FE-CZ.html");
  await expect(page).toHaveURL(/omniDoc-how-to-FE-EN\.html$/);
});
