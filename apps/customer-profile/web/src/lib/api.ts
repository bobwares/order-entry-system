/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: api.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: readApiHealth, readCustomers, createCustomer, updateCustomer, deleteCustomer
 * Description: Provides browser-side API client helpers for customer profile endpoints.
 */

import {
  isCustomerCollectionResponse,
  isCustomerRecord,
  type CustomerCollectionResponse,
  type CustomerMutationInput,
  type CustomerRecord,
  type HealthResponse
} from "@customer-profile/shared";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

async function parseJson<T>(
  response: Response,
  guard: (value: unknown) => value is T
): Promise<T | null> {
  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as unknown;
  return guard(payload) ? payload : null;
}

/** Reads the API health resource used by the web shell. */
export async function readApiHealth(
  fetchImpl: typeof fetch = fetch
): Promise<HealthResponse | null> {
  try {
    const response = await fetchImpl(`${apiUrl}/health`, {
      cache: "no-store"
    });

    return parseJson(
      response,
      (value: unknown): value is HealthResponse =>
        !!value &&
        typeof value === "object" &&
        (value as HealthResponse).status === "ok" &&
        typeof (value as HealthResponse).service === "string"
    );
  } catch {
    return null;
  }
}

/** Reads the current customer collection from the API. */
export async function readCustomers(
  fetchImpl: typeof fetch = fetch
): Promise<CustomerCollectionResponse | null> {
  try {
    const response = await fetchImpl(`${apiUrl}/customers`, {
      cache: "no-store"
    });

    return parseJson(response, isCustomerCollectionResponse);
  } catch {
    return null;
  }
}

/** Creates a customer record through the API. */
export async function createCustomer(
  input: CustomerMutationInput,
  fetchImpl: typeof fetch = fetch
): Promise<CustomerRecord | null> {
  try {
    const response = await fetchImpl(`${apiUrl}/customers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input)
    });

    return parseJson(response, isCustomerRecord);
  } catch {
    return null;
  }
}

/** Updates a customer record through the API. */
export async function updateCustomer(
  id: string,
  input: CustomerMutationInput,
  fetchImpl: typeof fetch = fetch
): Promise<CustomerRecord | null> {
  try {
    const response = await fetchImpl(`${apiUrl}/customers/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input)
    });

    return parseJson(response, isCustomerRecord);
  } catch {
    return null;
  }
}

/** Deletes a customer record through the API. */
export async function deleteCustomer(
  id: string,
  fetchImpl: typeof fetch = fetch
): Promise<CustomerRecord | null> {
  try {
    const response = await fetchImpl(`${apiUrl}/customers/${id}`, {
      method: "DELETE"
    });

    return parseJson(response, isCustomerRecord);
  } catch {
    return null;
  }
}
