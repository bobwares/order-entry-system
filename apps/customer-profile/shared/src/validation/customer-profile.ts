/**
 * App: Customer Profile
 * Package: @customer-profile/shared
 * File: customer-profile.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: isCustomerRecord, isCustomerCollectionResponse, isCustomerMutationInput, isCustomerProfileBootstrap
 * Description: Provides runtime guards for customer profile contracts.
 */

import type {
  AddressSummary,
  CapabilityCard,
  CustomerCollectionResponse,
  CustomerMutationInput,
  CustomerRecord,
  FullName,
  PhoneNumber,
  PostalAddress,
  CustomerProfileBootstrap,
  HealthResponse,
  OrderHistoryItem,
  PaymentMethodSummary,
  WorkerJobSummary
} from "../contracts/customer-profile";

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isFullName(value: unknown): value is FullName {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as FullName;
  return (
    typeof candidate.last === "string" &&
    typeof candidate.first === "string" &&
    typeof candidate.middleInitial === "string"
  );
}

function isPhoneNumber(value: unknown): value is PhoneNumber {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as PhoneNumber;
  return (
    ["home", "work", "cell", "fax", "other"].includes(candidate.category) &&
    typeof candidate.countryCode === "string" &&
    typeof candidate.areaCode === "string" &&
    typeof candidate.prefix === "string" &&
    typeof candidate.lineNumber === "string" &&
    typeof candidate.extension === "string"
  );
}

function isPostalAddress(value: unknown): value is PostalAddress {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as PostalAddress;
  return (
    typeof candidate.addressLine1 === "string" &&
    typeof candidate.addressLine2 === "string" &&
    typeof candidate.city === "string" &&
    typeof candidate.region === "string" &&
    typeof candidate.postalCode === "string" &&
    typeof candidate.country === "string"
  );
}

function isAddressSummary(value: unknown): value is AddressSummary {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as AddressSummary;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.label === "string" &&
    (candidate.type === "shipping" || candidate.type === "billing") &&
    typeof candidate.recipient === "string" &&
    isStringArray(candidate.lines) &&
    typeof candidate.city === "string" &&
    typeof candidate.region === "string" &&
    typeof candidate.postalCode === "string" &&
    typeof candidate.country === "string" &&
    typeof candidate.isDefault === "boolean"
  );
}

function isCustomerLifecycleStatus(value: unknown): value is CustomerRecord["status"] {
  return ["active", "inactive", "deletion-requested"].includes(String(value));
}

/** Narrows unknown input to a full customer record. */
export function isCustomerRecord(value: unknown): value is CustomerRecord {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as CustomerRecord;
  return (
    typeof candidate.id === "string" &&
    isFullName(candidate.fullName) &&
    typeof candidate.email === "string" &&
    isPhoneNumber(candidate.phone) &&
    typeof candidate.company === "string" &&
    isCustomerLifecycleStatus(candidate.status) &&
    typeof candidate.preferredLanguage === "string" &&
    typeof candidate.preferredCurrency === "string" &&
    isPostalAddress(candidate.shippingAddress) &&
    isPostalAddress(candidate.billingAddress) &&
    typeof candidate.newsletterOptIn === "boolean" &&
    typeof candidate.notes === "string" &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.updatedAt === "string"
  );
}

/** Narrows unknown input to a customer collection response. */
export function isCustomerCollectionResponse(value: unknown): value is CustomerCollectionResponse {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as CustomerCollectionResponse;
  return (
    Array.isArray(candidate.items) &&
    candidate.items.every(isCustomerRecord) &&
    typeof candidate.total === "number"
  );
}

/** Narrows unknown input to a customer mutation payload. */
export function isCustomerMutationInput(value: unknown): value is CustomerMutationInput {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as CustomerMutationInput;
  return (
    isFullName(candidate.fullName) &&
    typeof candidate.email === "string" &&
    isPhoneNumber(candidate.phone) &&
    typeof candidate.company === "string" &&
    isCustomerLifecycleStatus(candidate.status) &&
    typeof candidate.preferredLanguage === "string" &&
    typeof candidate.preferredCurrency === "string" &&
    isPostalAddress(candidate.shippingAddress) &&
    isPostalAddress(candidate.billingAddress) &&
    typeof candidate.newsletterOptIn === "boolean" &&
    typeof candidate.notes === "string"
  );
}

function isPaymentMethodSummary(value: unknown): value is PaymentMethodSummary {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as PaymentMethodSummary;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.brand === "string" &&
    typeof candidate.last4 === "string" &&
    typeof candidate.expiryMonth === "number" &&
    typeof candidate.expiryYear === "number" &&
    typeof candidate.provider === "string" &&
    typeof candidate.isDefault === "boolean"
  );
}

function isOrderHistoryItem(value: unknown): value is OrderHistoryItem {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as OrderHistoryItem;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.placedAt === "string" &&
    ["submitted", "processing", "shipped", "completed"].includes(candidate.status) &&
    typeof candidate.totalAmount === "string" &&
    typeof candidate.channel === "string"
  );
}

function isCapabilityCard(value: unknown): value is CapabilityCard {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as CapabilityCard;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.summary === "string" &&
    typeof candidate.route === "string" &&
    ["planned", "ready", "live"].includes(candidate.status) &&
    ["web", "api", "shared", "workers"].includes(candidate.owner)
  );
}

function isWorkerJobSummary(value: unknown): value is WorkerJobSummary {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as WorkerJobSummary;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.schedule === "string" &&
    ["ready", "placeholder"].includes(candidate.status) &&
    typeof candidate.summary === "string"
  );
}

function isHealthResponse(value: unknown): value is HealthResponse {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as HealthResponse;
  return (
    candidate.status === "ok" &&
    typeof candidate.service === "string" &&
    typeof candidate.timestamp === "string" &&
    typeof candidate.boundedContext === "string" &&
    Array.isArray(candidate.surfaces) &&
    candidate.surfaces.every(
      (surface: unknown) =>
        surface &&
        typeof surface === "object" &&
        ["web", "api", "shared", "workers"].includes((surface as { name: string }).name) &&
        ["planned", "ready", "live"].includes((surface as { status: string }).status) &&
        typeof (surface as { summary: string }).summary === "string"
    )
  );
}

/** Narrows unknown input to the full customer profile bootstrap response. */
export function isCustomerProfileBootstrap(value: unknown): value is CustomerProfileBootstrap {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as CustomerProfileBootstrap;
  return (
    candidate.application?.name === "customer-profile" &&
    candidate.application?.boundedContext === "Customer Management" &&
    typeof candidate.application?.generatedAt === "string" &&
    typeof candidate.application?.description === "string" &&
    isHealthResponse(candidate.health) &&
    typeof candidate.customer?.id === "string" &&
    isFullName(candidate.customer?.fullName) &&
    typeof candidate.customer?.email === "string" &&
    isPhoneNumber(candidate.customer?.phone) &&
    ["active", "inactive", "deletion-requested"].includes(candidate.customer?.status) &&
    typeof candidate.customer?.defaultShippingAddressId === "string" &&
    typeof candidate.customer?.defaultBillingAddressId === "string" &&
    Array.isArray(candidate.customer?.addresses) &&
    candidate.customer.addresses.every(isAddressSummary) &&
    Array.isArray(candidate.customer?.paymentMethods) &&
    candidate.customer.paymentMethods.every(isPaymentMethodSummary) &&
    typeof candidate.customer?.preferences?.preferredLanguage === "string" &&
    typeof candidate.customer?.preferences?.preferredCurrency === "string" &&
    typeof candidate.customer?.preferences?.newsletterOptIn === "boolean" &&
    typeof candidate.customer?.preferences?.smsOptIn === "boolean" &&
    typeof candidate.customer?.preferences?.orderUpdatesByEmail === "boolean" &&
    Array.isArray(candidate.capabilities) &&
    candidate.capabilities.every(isCapabilityCard) &&
    Array.isArray(candidate.orderHistory) &&
    candidate.orderHistory.every(isOrderHistoryItem) &&
    Array.isArray(candidate.workerJobs) &&
    candidate.workerJobs.every(isWorkerJobSummary) &&
    Array.isArray(candidate.adminHighlights) &&
    candidate.adminHighlights.every(
      (highlight: unknown) =>
        highlight &&
        typeof highlight === "object" &&
        ["customer", "admin", "support", "worker"].includes(
          (highlight as { role: string }).role
        ) &&
        typeof (highlight as { summary: string }).summary === "string"
    )
  );
}
