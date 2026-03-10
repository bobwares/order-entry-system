/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: customer.seed.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: seededCustomers
 * Description: Seeds persisted customer records for the API workspace.
 */

import type { CustomerRecord } from "../../shared-contracts";

const now = "2026-03-09T22:35:00.000Z";

/** Provides the persisted demo customer records used by the API shell. */
export const seededCustomers: CustomerRecord[] = [
  {
    id: "cust_demo_001",
    fullName: {
      last: "Thompson",
      first: "Avery",
      middleInitial: ""
    },
    email: "avery.thompson@northstar.example",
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
    notes: "Prefers shipping notifications by email.",
    createdAt: now,
    updatedAt: now
  },
  {
    id: "cust_demo_002",
    fullName: {
      last: "Lee",
      first: "Jordan",
      middleInitial: ""
    },
    email: "jordan.lee@lakeview.example",
    phone: {
      category: "work",
      countryCode: "1",
      areaCode: "773",
      prefix: "555",
      lineNumber: "0141",
      extension: ""
    },
    company: "Lakeview Components",
    status: "inactive",
    preferredLanguage: "en-US",
    preferredCurrency: "USD",
    shippingAddress: {
      addressLine1: "1515 Sheridan Rd",
      addressLine2: "",
      city: "Evanston",
      region: "IL",
      postalCode: "60201",
      country: "US"
    },
    billingAddress: {
      addressLine1: "900 Davis St",
      addressLine2: "",
      city: "Evanston",
      region: "IL",
      postalCode: "60201",
      country: "US"
    },
    newsletterOptIn: false,
    notes: "Account paused pending contract renewal.",
    createdAt: now,
    updatedAt: now
  }
];
