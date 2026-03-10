/**
 * App: Customer Profile
 * Package: @customer-profile/shared
 * File: customer-events.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: customerEventTypes, CustomerEventType, CustomerDomainEvent
 * Description: Declares customer event types shared across customer profile surfaces.
 */

/** Lists the domain event names emitted for customer aggregate changes. */
export const customerEventTypes = [
  "CustomerRegistered",
  "CustomerProfileUpdated",
  "AddressAdded",
  "AddressUpdated",
  "AddressRemoved",
  "DefaultAddressChanged",
  "PaymentMethodAdded",
  "PaymentMethodRemoved",
  "PreferencesChanged",
  "CustomerDeactivated",
  "ProfileDeletionRequested",
  "PasswordChanged"
] as const;

export type CustomerEventType = (typeof customerEventTypes)[number];

export interface CustomerDomainEvent<TPayload> {
  type: CustomerEventType;
  customerId: string;
  occurredAt: string;
  payload: TPayload;
}
