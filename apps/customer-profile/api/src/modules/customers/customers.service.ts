/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: customers.service.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: CustomersService
 * Description: Implements customers application logic for the API workspace.
 */

import { randomUUID } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import { dirname, resolve } from "path";
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import type {
  CustomerCollectionResponse,
  CustomerMutationInput,
  CustomerRecord,
  FullName,
  PhoneNumber,
  PostalAddress
} from "../../shared-contracts";
import { seededCustomers } from "./customer.seed";

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function normalizeFullName(fullName: FullName): FullName {
  return {
    last: fullName.last.trim(),
    first: fullName.first.trim(),
    middleInitial: fullName.middleInitial.trim().slice(0, 1).toUpperCase()
  };
}

function normalizePhone(phone: PhoneNumber): PhoneNumber {
  return {
    category: phone.category,
    countryCode: digitsOnly(phone.countryCode),
    areaCode: digitsOnly(phone.areaCode),
    prefix: digitsOnly(phone.prefix),
    lineNumber: digitsOnly(phone.lineNumber),
    extension: digitsOnly(phone.extension)
  };
}

function normalizeAddress(address: PostalAddress): PostalAddress {
  return {
    addressLine1: address.addressLine1.trim(),
    addressLine2: address.addressLine2.trim(),
    city: address.city.trim(),
    region: address.region.trim(),
    postalCode: address.postalCode.trim().toUpperCase(),
    country: address.country.trim().toUpperCase()
  };
}

function formatFullName(fullName: FullName): string {
  return [fullName.first, fullName.middleInitial ? `${fullName.middleInitial}.` : "", fullName.last]
    .filter(Boolean)
    .join(" ");
}

function formatPhone(phone: PhoneNumber): string {
  const number = `+${phone.countryCode} ${phone.areaCode} ${phone.prefix} ${phone.lineNumber}`;
  const extension = phone.extension ? ` ext ${phone.extension}` : "";
  return `${phone.category} ${number}${extension}`;
}

function formatAddress(address: PostalAddress): string {
  return [
    address.addressLine1,
    address.addressLine2,
    address.city,
    address.region,
    address.postalCode,
    address.country
  ]
    .filter(Boolean)
    .join(" ");
}

function normalizeInput(input: CustomerMutationInput): CustomerMutationInput {
  return {
    fullName: normalizeFullName(input.fullName),
    email: input.email.trim().toLowerCase(),
    phone: normalizePhone(input.phone),
    company: input.company.trim(),
    status: input.status,
    preferredLanguage: input.preferredLanguage.trim(),
    preferredCurrency: input.preferredCurrency.trim().toUpperCase(),
    shippingAddress: normalizeAddress(input.shippingAddress),
    billingAddress: normalizeAddress(input.billingAddress),
    newsletterOptIn: input.newsletterOptIn,
    notes: input.notes.trim()
  };
}

function validateInput(input: CustomerMutationInput): void {
  const normalized = normalizeInput(input);

  if (
    !normalized.fullName.first ||
    !normalized.fullName.last ||
    !normalized.email ||
    !normalized.phone.countryCode ||
    !normalized.phone.areaCode ||
    !normalized.phone.prefix ||
    !normalized.phone.lineNumber
  ) {
    throw new BadRequestException(
      "First name, last name, email, and a complete phone number are required."
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
    throw new BadRequestException("Email must be valid.");
  }

  if (normalized.fullName.middleInitial && !/^[A-Z]$/.test(normalized.fullName.middleInitial)) {
    throw new BadRequestException("Middle initial must be a single letter.");
  }

  if (!["home", "work", "cell", "fax", "other"].includes(normalized.phone.category)) {
    throw new BadRequestException("Phone category must be home, work, cell, fax, or other.");
  }

  if (!/^\d{1,3}$/.test(normalized.phone.countryCode)) {
    throw new BadRequestException("Phone country code must be 1 to 3 digits.");
  }

  if (!/^\d{3}$/.test(normalized.phone.areaCode)) {
    throw new BadRequestException("Phone area code must be 3 digits.");
  }

  if (!/^\d{3}$/.test(normalized.phone.prefix)) {
    throw new BadRequestException("Phone prefix must be 3 digits.");
  }

  if (!/^\d{4}$/.test(normalized.phone.lineNumber)) {
    throw new BadRequestException("Phone line number must be 4 digits.");
  }

  if (normalized.phone.extension && !/^\d{1,10}$/.test(normalized.phone.extension)) {
    throw new BadRequestException("Phone extension must be numeric.");
  }
}

@Injectable()
export class CustomersService {
  private readonly dataFilePath =
    process.env.CUSTOMER_PROFILE_DATA_FILE ??
    resolve(process.cwd(), "data", "customers.json");

  private async ensureStore(): Promise<void> {
    await mkdir(dirname(this.dataFilePath), { recursive: true });

    try {
      await readFile(this.dataFilePath, "utf8");
    } catch {
      await this.writeCustomers(seededCustomers);
    }
  }

  private async readCustomers(): Promise<CustomerRecord[]> {
    await this.ensureStore();
    const raw = await readFile(this.dataFilePath, "utf8");
    return JSON.parse(raw) as CustomerRecord[];
  }

  private async writeCustomers(customers: CustomerRecord[]): Promise<void> {
    await mkdir(dirname(this.dataFilePath), { recursive: true });
    await writeFile(this.dataFilePath, `${JSON.stringify(customers, null, 2)}\n`, "utf8");
  }

  async list(query = ""): Promise<CustomerCollectionResponse> {
    const customers = await this.readCustomers();
    const normalizedQuery = query.trim().toLowerCase();
    const items = normalizedQuery
      ? customers.filter((customer) =>
          [
            formatFullName(customer.fullName),
            customer.email,
            formatPhone(customer.phone),
            customer.company,
            formatAddress(customer.shippingAddress),
            formatAddress(customer.billingAddress)
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        )
      : customers;

    return {
      items,
      total: items.length
    };
  }

  async readOne(id: string): Promise<CustomerRecord> {
    const customers = await this.readCustomers();
    const customer = customers.find((candidate) => candidate.id === id);

    if (!customer) {
      throw new NotFoundException(`Customer ${id} not found.`);
    }

    return customer;
  }

  async create(input: CustomerMutationInput): Promise<CustomerRecord> {
    validateInput(input);
    const normalized = normalizeInput(input);
    const customers = await this.readCustomers();
    const timestamp = new Date().toISOString();

    const customer: CustomerRecord = {
      id: `cust_${randomUUID().slice(0, 8)}`,
      ...normalized,
      createdAt: timestamp,
      updatedAt: timestamp
    };

    await this.writeCustomers([customer, ...customers]);
    return customer;
  }

  async update(id: string, input: CustomerMutationInput): Promise<CustomerRecord> {
    validateInput(input);
    const normalized = normalizeInput(input);
    const customers = await this.readCustomers();
    const index = customers.findIndex((candidate) => candidate.id === id);

    if (index === -1) {
      throw new NotFoundException(`Customer ${id} not found.`);
    }

    const existing = customers[index]!;
    const updated: CustomerRecord = {
      ...existing,
      ...normalized,
      updatedAt: new Date().toISOString()
    };

    customers[index] = updated;
    await this.writeCustomers(customers);
    return updated;
  }

  async remove(id: string): Promise<CustomerRecord> {
    const customers = await this.readCustomers();
    const index = customers.findIndex((candidate) => candidate.id === id);

    if (index === -1) {
      throw new NotFoundException(`Customer ${id} not found.`);
    }

    const [removed] = customers.splice(index, 1);
    await this.writeCustomers(customers);
    return removed!;
  }
}
