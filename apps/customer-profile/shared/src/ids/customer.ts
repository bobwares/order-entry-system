/**
 * App: Customer Profile
 * Package: @customer-profile/shared
 * File: customer.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: buildCustomerId, buildAddressId, buildPaymentMethodId, customerIdPrefix, addressIdPrefix, paymentMethodIdPrefix
 * Description: Builds stable identifiers for customer-related records.
 */

/** Prefix applied to customer identifiers. */
export const customerIdPrefix = "cust_";
/** Prefix applied to address identifiers. */
export const addressIdPrefix = "addr_";
/** Prefix applied to payment-method identifiers. */
export const paymentMethodIdPrefix = "pay_";

/** Builds a customer identifier from a stable seed value. */
export function buildCustomerId(seed: string): string {
  return `${customerIdPrefix}${seed}`;
}

/** Builds an address identifier from a stable seed value. */
export function buildAddressId(seed: string): string {
  return `${addressIdPrefix}${seed}`;
}

/** Builds a payment-method identifier from a stable seed value. */
export function buildPaymentMethodId(seed: string): string {
  return `${paymentMethodIdPrefix}${seed}`;
}
