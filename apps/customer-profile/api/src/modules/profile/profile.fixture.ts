/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: profile.fixture.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: buildHealthResponse, buildCustomerProfileBootstrap
 * Description: Builds profile fixture data for the API workspace.
 */

import type {
  AddressSummary,
  ApplicationSurfaceStatus,
  CapabilityCard,
  CustomerProfileBootstrap,
  FullName,
  HealthResponse,
  OrderHistoryItem,
  PaymentMethodSummary,
  PhoneNumber,
  WorkerJobSummary
} from "../../shared-contracts";

function formatFullName(fullName: FullName): string {
  return [fullName.first, fullName.middleInitial ? `${fullName.middleInitial}.` : "", fullName.last]
    .filter(Boolean)
    .join(" ");
}

function buildSurfaceStatuses(): ApplicationSurfaceStatus[] {
  return [
    {
      name: "web",
      status: "ready",
      summary: "Next.js app-router shell for customer and admin profile journeys."
    },
    {
      name: "api",
      status: "live",
      summary: "NestJS shell endpoints for profile, admin, order-history, and privacy."
    },
    {
      name: "shared",
      status: "ready",
      summary: "Shared contracts, role models, identifiers, and validation helpers."
    },
    {
      name: "workers",
      status: "ready",
      summary: "Worker entrypoints for notification, privacy, outbox, and projection jobs."
    }
  ];
}

function buildAddresses(): AddressSummary[] {
  return [
    {
      id: "addr_ship_hq",
      label: "Chicago HQ",
      type: "shipping",
      recipient: "Avery Thompson",
      lines: ["401 W Fulton Market", "Suite 1200"],
      city: "Chicago",
      region: "IL",
      postalCode: "60607",
      country: "US",
      isDefault: true
    },
    {
      id: "addr_bill_hq",
      label: "Accounts Payable",
      type: "billing",
      recipient: "Avery Thompson",
      lines: ["233 N Michigan Ave", "Floor 8"],
      city: "Chicago",
      region: "IL",
      postalCode: "60601",
      country: "US",
      isDefault: true
    }
  ];
}

function buildPaymentMethods(): PaymentMethodSummary[] {
  return [
    {
      id: "pay_corp_visa",
      brand: "Visa",
      last4: "4242",
      expiryMonth: 11,
      expiryYear: 2028,
      provider: process.env.PAYMENT_PROVIDER_NAME ?? "tokenized-demo-gateway",
      isDefault: true
    },
    {
      id: "pay_travel_mc",
      brand: "Mastercard",
      last4: "4444",
      expiryMonth: 4,
      expiryYear: 2027,
      provider: process.env.PAYMENT_PROVIDER_NAME ?? "tokenized-demo-gateway",
      isDefault: false
    }
  ];
}

function buildCapabilities(): CapabilityCard[] {
  return [
    {
      id: "registration",
      title: "Registration",
      summary: "Sign-up blueprint with required identity, validation, and activation rules.",
      route: "/account",
      status: "ready",
      owner: "api"
    },
    {
      id: "authentication",
      title: "Authentication",
      summary: "Credential and MFA shell flows are mapped and isolated behind the auth module.",
      route: "/account",
      status: "ready",
      owner: "api"
    },
    {
      id: "profile",
      title: "Profile",
      summary: "Customer identity, lifecycle, and audit-friendly profile summary read model.",
      route: "/account",
      status: "live",
      owner: "web"
    },
    {
      id: "addresses",
      title: "Addresses",
      summary: "Default shipping and billing address management shell with aggregate boundaries.",
      route: "/account",
      status: "live",
      owner: "api"
    },
    {
      id: "payment-methods",
      title: "Payment Methods",
      summary: "Masked and tokenized payment references only, never raw PAN storage.",
      route: "/account",
      status: "ready",
      owner: "api"
    },
    {
      id: "preferences",
      title: "Preferences",
      summary: "Marketing and notification preferences modeled as profile-owned configuration.",
      route: "/account",
      status: "live",
      owner: "web"
    },
    {
      id: "order-history",
      title: "Order History",
      summary: "Read-only order projection sourced from the order-entry system.",
      route: "/account",
      status: "ready",
      owner: "workers"
    },
    {
      id: "admin",
      title: "Admin Search",
      summary: "Operational review surface for support and admin personas with stronger controls.",
      route: "/admin",
      status: "ready",
      owner: "web"
    },
    {
      id: "privacy",
      title: "Privacy",
      summary: "Export and deletion workflow shell coordinated through worker-backed jobs.",
      route: "/admin",
      status: "ready",
      owner: "workers"
    }
  ];
}

function buildOrderHistory(): OrderHistoryItem[] {
  return [
    {
      id: "SO-20488",
      placedAt: "2026-03-07T15:04:00.000Z",
      status: "processing",
      totalAmount: "$4,280.00",
      channel: process.env.ORDER_HISTORY_SOURCE ?? "order-entry-system"
    },
    {
      id: "SO-20412",
      placedAt: "2026-02-25T11:18:00.000Z",
      status: "shipped",
      totalAmount: "$2,118.00",
      channel: process.env.ORDER_HISTORY_SOURCE ?? "order-entry-system"
    },
    {
      id: "SO-20355",
      placedAt: "2026-02-11T17:42:00.000Z",
      status: "completed",
      totalAmount: "$7,940.00",
      channel: process.env.ORDER_HISTORY_SOURCE ?? "order-entry-system"
    }
  ];
}

function buildWorkerJobs(): WorkerJobSummary[] {
  return [
    {
      id: "outbox-dispatch",
      name: "Outbox Dispatch",
      schedule: "every 30s",
      status: "ready",
      summary: "Delivers domain events to downstream consumers with retry-safe handoff."
    },
    {
      id: "order-history-sync",
      name: "Order History Sync",
      schedule: "every 5m",
      status: "ready",
      summary: "Refreshes customer order-history projections from the order context."
    },
    {
      id: "privacy-export",
      name: "Privacy Export",
      schedule: "on demand",
      status: "ready",
      summary: "Packages export requests and routes them through auditable worker execution."
    },
    {
      id: "audit-shipper",
      name: "Audit Shipper",
      schedule: "every 60s",
      status: "placeholder",
      summary: `Ships profile access events to ${process.env.AUDIT_LOG_SINK ?? "stdout"} while the audit sink is being finalized.`
    }
  ];
}

/** Builds the health payload returned by the customer profile API shell. */
export function buildHealthResponse(): HealthResponse {
  return {
    status: "ok",
    service: "customer-profile-api",
    timestamp: new Date().toISOString(),
    boundedContext: "Customer Management",
    surfaces: buildSurfaceStatuses()
  };
}

/** Builds the full bootstrap payload that hydrates the customer profile experience. */
export function buildCustomerProfileBootstrap(): CustomerProfileBootstrap {
  const addresses = buildAddresses();
  const paymentMethods = buildPaymentMethods();
  const shippingAddress = addresses[0]!;
  const billingAddress = addresses[1]!;
  const fullName: FullName = {
    last: "Thompson",
    first: "Avery",
    middleInitial: ""
  };
  const phone: PhoneNumber = {
    category: "work",
    countryCode: "1",
    areaCode: "312",
    prefix: "555",
    lineNumber: "0188",
    extension: "204"
  };

  shippingAddress.recipient = formatFullName(fullName);
  billingAddress.recipient = formatFullName(fullName);

  return {
    application: {
      name: "customer-profile",
      boundedContext: "Customer Management",
      generatedAt: new Date().toISOString(),
      description:
        "Customer identity and self-service shell app for the order-entry workspace."
    },
    health: buildHealthResponse(),
    customer: {
      id: process.env.CUSTOMER_PROFILE_DEFAULT_CUSTOMER_ID ?? "cust_demo_001",
      fullName,
      email: "avery.thompson@northstar.example",
      phone,
      status: "active",
      defaultShippingAddressId: shippingAddress.id,
      defaultBillingAddressId: billingAddress.id,
      addresses,
      paymentMethods,
      preferences: {
        preferredLanguage: "en-US",
        preferredCurrency: "USD",
        newsletterOptIn: true,
        smsOptIn: false,
        orderUpdatesByEmail: true
      }
    },
    capabilities: buildCapabilities(),
    orderHistory: buildOrderHistory(),
    workerJobs: buildWorkerJobs(),
    adminHighlights: [
      {
        role: "admin",
        summary: "Search and review capabilities are modeled as query-side concerns."
      },
      {
        role: "support",
        summary: "Support users can inspect customer state without becoming the source of truth for orders."
      }
    ]
  };
}
