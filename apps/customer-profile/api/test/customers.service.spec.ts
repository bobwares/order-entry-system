/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: customers.service.spec.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Verifies Customers.service behavior.
 */

import { mkdtemp, readFile, rm } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";
import { CustomersService } from "../src/modules/customers/customers.service";

describe("CustomersService", () => {
  let previousDataFile: string | undefined;
  let tempDir: string;
  let service: CustomersService;

  beforeEach(async () => {
    previousDataFile = process.env.CUSTOMER_PROFILE_DATA_FILE;
    tempDir = await mkdtemp(join(tmpdir(), "customer-profile-service-"));
    process.env.CUSTOMER_PROFILE_DATA_FILE = join(tempDir, "customers.json");
    service = new CustomersService();
  });

  afterEach(async () => {
    if (previousDataFile === undefined) {
      delete process.env.CUSTOMER_PROFILE_DATA_FILE;
    } else {
      process.env.CUSTOMER_PROFILE_DATA_FILE = previousDataFile;
    }

    await rm(tempDir, { recursive: true, force: true });
  });

  it("seeds customers when the data file does not exist", async () => {
    const collection = await service.list();

    expect(collection.total).toBeGreaterThanOrEqual(2);
    expect(collection.items[0]?.fullName.first).toBe("Avery");
  });

  it("creates, updates, and deletes a customer record", async () => {
    const created = await service.create({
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
      status: "active",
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
      newsletterOptIn: true,
      notes: "Priority account"
    });

    expect(created.id).toMatch(/^cust_/);

    const updated = await service.update(created.id, {
      ...created,
      preferredCurrency: "CAD",
      notes: "Updated notes"
    });

    expect(updated.preferredCurrency).toBe("CAD");
    expect(updated.notes).toBe("Updated notes");
    expect(updated.fullName.middleInitial).toBe("J");
    expect(updated.phone.extension).toBe("77");

    const removed = await service.remove(created.id);
    expect(removed.id).toBe(created.id);

    const persisted = JSON.parse(
      await readFile(process.env.CUSTOMER_PROFILE_DATA_FILE!, "utf8")
    ) as Array<{ id: string }>;

    expect(persisted.some((customer) => customer.id === created.id)).toBe(false);
  });
});
