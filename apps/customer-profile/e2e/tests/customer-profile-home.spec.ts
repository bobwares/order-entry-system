/**
 * App: Customer Profile
 * Package: e2e
 * File: customer-profile-home.spec.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Verifies Customer Profile Home behavior.
 */

import { expect, test } from "@playwright/test";

test("creates and deletes a customer profile", async ({ page }) => {
  const suffix = Date.now();
  const firstName = "Playwright";
  const lastName = `Customer${suffix}`;
  const formattedName = `${firstName} ${lastName}`;
  const email = `playwright-${suffix}@example.com`;

  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Customer Profile Manager" })).toBeVisible();

  await page.getByLabel("Last name").fill(lastName);
  await page.getByLabel("First name").fill(firstName);
  await page.getByLabel("Company").fill("Playwright Industries");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Category").selectOption("work");
  await page.getByLabel("Country code").fill("1");
  await page.getByLabel("Area code").fill("312");
  await page.getByLabel("Prefix").fill("555");
  await page.getByLabel("Line number").fill("0999");
  await page.getByLabel("Address line 1").nth(0).fill("100 Test Ave");
  await page.getByLabel("City").nth(0).fill("Chicago");
  await page.getByLabel("Region").nth(0).fill("IL");
  await page.getByLabel("Postal code").nth(0).fill("60601");
  await page.getByLabel("Country").nth(0).fill("US");
  await page.getByLabel("Address line 1").nth(1).fill("200 Test Ave");
  await page.getByLabel("City").nth(1).fill("Chicago");
  await page.getByLabel("Region").nth(1).fill("IL");
  await page.getByLabel("Postal code").nth(1).fill("60602");
  await page.getByLabel("Country").nth(1).fill("US");
  await page.getByLabel("Notes").fill("Created by Playwright");

  await page.getByRole("button", { name: "Create customer" }).click();

  await expect(page.getByText(`Created ${formattedName}.`)).toBeVisible();
  await expect(page.getByText(formattedName)).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete" }).first().click();

  await expect(page.getByText(`Deleted ${formattedName}.`)).toBeVisible();
  await expect(page.getByText(email)).not.toBeVisible();
});
