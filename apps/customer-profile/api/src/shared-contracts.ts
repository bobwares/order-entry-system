/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: shared-contracts.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: CapabilityStatus, CustomerLifecycleStatus, ContractActorRole, ApplicationSurfaceStatus, HealthResponse, AddressSummary, PaymentMethodSummary, PreferenceSummary, OrderHistoryItem, CapabilityCard, WorkerJobSummary, AdminHighlight, PhoneCategory, FullName, PhoneNumber, PostalAddress, CustomerProfileSummary, CustomerRecord, CustomerCollectionResponse, CustomerMutationInput, CustomerProfileBootstrap
 * Description: Re-exports shared contracts for the @customer-profile/api workspace.
 */

export type CapabilityStatus = "planned" | "ready" | "live";
export type CustomerLifecycleStatus = "active" | "inactive" | "deletion-requested";
export type ContractActorRole = "customer" | "admin" | "support" | "worker";

export interface ApplicationSurfaceStatus {
  name: "web" | "api" | "shared" | "workers";
  status: CapabilityStatus;
  summary: string;
}

export interface HealthResponse {
  status: "ok";
  service: string;
  timestamp: string;
  boundedContext: string;
  surfaces: ApplicationSurfaceStatus[];
}

export interface AddressSummary {
  id: string;
  label: string;
  type: "shipping" | "billing";
  recipient: string;
  lines: string[];
  city: string;
  region: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface PaymentMethodSummary {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  provider: string;
  isDefault: boolean;
}

export interface PreferenceSummary {
  preferredLanguage: string;
  preferredCurrency: string;
  newsletterOptIn: boolean;
  smsOptIn: boolean;
  orderUpdatesByEmail: boolean;
}

export interface OrderHistoryItem {
  id: string;
  placedAt: string;
  status: "submitted" | "processing" | "shipped" | "completed";
  totalAmount: string;
  channel: string;
}

export interface CapabilityCard {
  id: string;
  title: string;
  summary: string;
  route: "/" | "/account" | "/admin";
  status: CapabilityStatus;
  owner: "web" | "api" | "shared" | "workers";
}

export interface WorkerJobSummary {
  id: string;
  name: string;
  schedule: string;
  status: "ready" | "placeholder";
  summary: string;
}

export interface AdminHighlight {
  role: ContractActorRole;
  summary: string;
}

export type PhoneCategory = "home" | "work" | "cell" | "fax" | "other";

export interface FullName {
  last: string;
  first: string;
  middleInitial: string;
}

export interface PhoneNumber {
  category: PhoneCategory;
  countryCode: string;
  areaCode: string;
  prefix: string;
  lineNumber: string;
  extension: string;
}

export interface PostalAddress {
  addressLine1: string;
  addressLine2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface CustomerProfileSummary {
  id: string;
  fullName: FullName;
  email: string;
  phone: PhoneNumber;
  status: CustomerLifecycleStatus;
  defaultShippingAddressId: string;
  defaultBillingAddressId: string;
  addresses: AddressSummary[];
  paymentMethods: PaymentMethodSummary[];
  preferences: PreferenceSummary;
}

export interface CustomerRecord {
  id: string;
  fullName: FullName;
  email: string;
  phone: PhoneNumber;
  company: string;
  status: CustomerLifecycleStatus;
  preferredLanguage: string;
  preferredCurrency: string;
  shippingAddress: PostalAddress;
  billingAddress: PostalAddress;
  newsletterOptIn: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerCollectionResponse {
  items: CustomerRecord[];
  total: number;
}

export interface CustomerMutationInput {
  fullName: FullName;
  email: string;
  phone: PhoneNumber;
  company: string;
  status: CustomerLifecycleStatus;
  preferredLanguage: string;
  preferredCurrency: string;
  shippingAddress: PostalAddress;
  billingAddress: PostalAddress;
  newsletterOptIn: boolean;
  notes: string;
}

export interface CustomerProfileBootstrap {
  application: {
    name: "customer-profile";
    boundedContext: "Customer Management";
    generatedAt: string;
    description: string;
  };
  health: HealthResponse;
  customer: CustomerProfileSummary;
  capabilities: CapabilityCard[];
  orderHistory: OrderHistoryItem[];
  workerJobs: WorkerJobSummary[];
  adminHighlights: AdminHighlight[];
}
