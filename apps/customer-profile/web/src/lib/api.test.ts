/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: api.test.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Verifies the browser-side API client helpers.
 */

import type { CustomerMutationInput } from "@customer-profile/shared";
import { createCustomer, readCustomers } from "./api";

describe("readCustomers", () => {
  it("returns the parsed customer collection when the API responds", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [
          {
            id: "cust_demo_001",
            fullName: {
              last: "Thompson",
              first: "Avery",
              middleInitial: ""
            },
            email: "avery@example.com",
            phone: {
              category: "work",
              countryCode: "1",
              areaCode: "312",
              prefix: "555",
              lineNumber: "0188",
              extension: "204"
            },
            company: "Northstar Industrial",
            status: "active",
            preferredLanguage: "en-US",
            preferredCurrency: "USD",
            shippingAddress: {
              addressLine1: "401 W Fulton Market",
              addressLine2: "Suite 1200",
              city: "Chicago",
              region: "IL",
              postalCode: "60607",
              country: "US"
            },
            billingAddress: {
              addressLine1: "233 N Michigan Ave",
              addressLine2: "Floor 8",
              city: "Chicago",
              region: "IL",
              postalCode: "60601",
              country: "US"
            },
            newsletterOptIn: true,
            notes: "",
            createdAt: "2026-03-09T00:00:00.000Z",
            updatedAt: "2026-03-09T00:00:00.000Z"
          }
        ],
        total: 1
      })
    });

    await expect(readCustomers(fetchMock as unknown as typeof fetch)).resolves.toMatchObject({
      total: 1,
      items: [{ fullName: { first: "Avery", last: "Thompson" } }]
    });

    expect(fetchMock).toHaveBeenCalledWith("http://localhost:3001/customers", {
      cache: "no-store"
    });
  });
});

describe("createCustomer", () => {
  it("posts a customer mutation payload and returns the saved record", async () => {
    const input: CustomerMutationInput = {
      fullName: {
        last: "Morgan",
        first: "Taylor",
        middleInitial: "J"
      },
      email: "taylor@example.com",
      phone: {
        category: "work",
        countryCode: "1",
        areaCode: "312",
        prefix: "555",
        lineNumber: "0123",
        extension: "77"
      },
      company: "Summit Parts",
      status: "active" as const,
      preferredLanguage: "en-US",
      preferredCurrency: "USD",
      shippingAddress: {
        addressLine1: "515 W Monroe St",
        addressLine2: "Suite 900",
        city: "Chicago",
        region: "IL",
        postalCode: "60661",
        country: "US"
      },
      billingAddress: {
        addressLine1: "515 W Monroe St",
        addressLine2: "Floor 9",
        city: "Chicago",
        region: "IL",
        postalCode: "60661",
        country: "US"
      },
      newsletterOptIn: false,
      notes: "Priority account"
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "cust_created_001",
        ...input,
        createdAt: "2026-03-09T00:00:00.000Z",
        updatedAt: "2026-03-09T00:00:00.000Z"
      })
    });

    await expect(createCustomer(input, fetchMock as unknown as typeof fetch)).resolves.toMatchObject({
      id: "cust_created_001",
      fullName: { first: "Taylor", last: "Morgan" }
    });

    expect(fetchMock).toHaveBeenCalledWith("http://localhost:3001/customers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input)
    });
  });
});
