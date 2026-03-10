/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: customer-crud-app.tsx
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: CustomerCrudApp
 * Description: Renders the customer CRUD interface and client-side mutation flows.
 */

"use client";

import type { CustomerMutationInput, CustomerRecord } from "@customer-profile/shared";
import { useDeferredValue, useEffect, useState, useTransition } from "react";
import {
  createCustomer,
  deleteCustomer,
  readApiHealth,
  readCustomers,
  updateCustomer
} from "@/lib/api";

function createEmptyForm(): CustomerMutationInput {
  return {
    fullName: {
      last: "",
      first: "",
      middleInitial: ""
    },
    email: "",
    phone: {
      category: "work",
      countryCode: "1",
      areaCode: "",
      prefix: "",
      lineNumber: "",
      extension: ""
    },
    company: "",
    status: "active",
    preferredLanguage: "en-US",
    preferredCurrency: "USD",
    shippingAddress: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "US"
    },
    billingAddress: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      region: "",
      postalCode: "",
      country: "US"
    },
    newsletterOptIn: false,
    notes: ""
  };
}

function mapCustomerToForm(customer: CustomerRecord): CustomerMutationInput {
  return {
    fullName: {
      ...customer.fullName
    },
    email: customer.email,
    phone: {
      ...customer.phone
    },
    company: customer.company,
    status: customer.status,
    preferredLanguage: customer.preferredLanguage,
    preferredCurrency: customer.preferredCurrency,
    shippingAddress: {
      ...customer.shippingAddress
    },
    billingAddress: {
      ...customer.billingAddress
    },
    newsletterOptIn: customer.newsletterOptIn,
    notes: customer.notes
  };
}

function formatFullName(fullName: CustomerRecord["fullName"]): string {
  return [fullName.first, fullName.middleInitial ? `${fullName.middleInitial}.` : "", fullName.last]
    .filter(Boolean)
    .join(" ");
}

function formatPhone(phone: CustomerRecord["phone"]): string {
  const extension = phone.extension ? ` ext ${phone.extension}` : "";
  return `${phone.category}: +${phone.countryCode} (${phone.areaCode}) ${phone.prefix}-${phone.lineNumber}${extension}`;
}

function formatAddress(address: CustomerRecord["shippingAddress"]): string {
  return [
    address.addressLine1,
    address.addressLine2,
    [address.city, address.region, address.postalCode].filter(Boolean).join(", "),
    address.country
  ]
    .filter(Boolean)
    .join(" ");
}

function buildSearchText(customer: CustomerRecord): string {
  return [
    formatFullName(customer.fullName),
    customer.fullName.last,
    customer.fullName.first,
    customer.fullName.middleInitial,
    customer.email,
    customer.company,
    formatPhone(customer.phone),
    formatAddress(customer.shippingAddress),
    formatAddress(customer.billingAddress)
  ]
    .join(" ")
    .toLowerCase();
}

/** Renders the interactive CRUD experience for customer records. */
export function CustomerCrudApp(): React.ReactElement {
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [form, setForm] = useState<CustomerMutationInput>(() => createEmptyForm());
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
  const [healthText, setHealthText] = useState("Checking API...");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    void (async () => {
      const [health, collection] = await Promise.all([readApiHealth(), readCustomers()]);

      setHealthText(health ? `${health.service} is online` : "API unavailable");

      if (collection) {
        setCustomers(collection.items);
      } else {
        setError("Failed to load customers from the API.");
      }
    })();
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    buildSearchText(customer).includes(deferredSearch.trim().toLowerCase())
  );

  function beginCreate(): void {
    setSelectedId(null);
    setForm(createEmptyForm());
    setMessage("Creating a new customer.");
    setError(null);
  }

  function beginEdit(customer: CustomerRecord): void {
    setSelectedId(customer.id);
    setForm(mapCustomerToForm(customer));
    setMessage(`Editing ${formatFullName(customer.fullName)}.`);
    setError(null);
  }

  function setFullNameField(
    field: keyof CustomerMutationInput["fullName"],
    value: string
  ): void {
    setForm((current) => ({
      ...current,
      fullName: {
        ...current.fullName,
        [field]: value
      }
    }));
  }

  function setPhoneField(field: keyof CustomerMutationInput["phone"], value: string): void {
    setForm((current) => ({
      ...current,
      phone: {
        ...current.phone,
        [field]: value
      }
    }));
  }

  function setShippingAddressField(
    field: keyof CustomerMutationInput["shippingAddress"],
    value: string
  ): void {
    setForm((current) => ({
      ...current,
      shippingAddress: {
        ...current.shippingAddress,
        [field]: value
      }
    }));
  }

  function setBillingAddressField(
    field: keyof CustomerMutationInput["billingAddress"],
    value: string
  ): void {
    setForm((current) => ({
      ...current,
      billingAddress: {
        ...current.billingAddress,
        [field]: value
      }
    }));
  }

  async function reloadCustomers(nextSelectedId?: string | null): Promise<void> {
    const collection = await readCustomers();

    if (!collection) {
      setError("Failed to refresh customers after saving.");
      return;
    }

    startTransition(() => {
      setCustomers(collection.items);
    });

    if (nextSelectedId) {
      const nextSelected = collection.items.find((customer) => customer.id === nextSelectedId);
      if (nextSelected) {
        setSelectedId(nextSelected.id);
        setForm(mapCustomerToForm(nextSelected));
      }
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setError(null);

    const saved = selectedId ? await updateCustomer(selectedId, form) : await createCustomer(form);

    if (!saved) {
      setError("Save failed. Check the API and required fields.");
      return;
    }

    await reloadCustomers(saved.id);
    setMessage(
      selectedId
        ? `Updated ${formatFullName(saved.fullName)}.`
        : `Created ${formatFullName(saved.fullName)}.`
    );
  }

  async function handleDelete(id: string): Promise<void> {
    const target = customers.find((customer) => customer.id === id);

    if (!target || !window.confirm(`Delete ${formatFullName(target.fullName)}?`)) {
      return;
    }

    setError(null);
    const removed = await deleteCustomer(id);

    if (!removed) {
      setError("Delete failed. Check the API and try again.");
      return;
    }

    const nextSelection = selectedId === id ? null : selectedId;
    if (!nextSelection) {
      setSelectedId(null);
      setForm(createEmptyForm());
    }

    await reloadCustomers(nextSelection);
    setMessage(`Deleted ${formatFullName(removed.fullName)}.`);
  }

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Working CRUD App</p>
          <h1>Customer Profile Manager</h1>
          <p className="lede">
            Create, search, update, and delete customer profiles against a persisted NestJS API.
            Records are stored in the API data file instead of a fixed demo payload.
          </p>
        </div>

        <aside className="signal-panel">
          <span className="signal-label">API status</span>
          <strong>{healthText}</strong>
          <span className="signal-meta">
            Customers: {customers.length}
            {isPending ? " • refreshing" : ""}
          </span>
        </aside>
      </section>

      <section className="summary-strip">
        <article className="summary-card">
          <span className="card-kicker">Persisted records</span>
          <strong>{customers.length}</strong>
          <p>Stored in `api/data/customers.json` by default.</p>
        </article>
        <article className="summary-card">
          <span className="card-kicker">Current mode</span>
          <strong>{selectedId ? "Edit customer" : "Create customer"}</strong>
          <p>Use the list to load an existing record into the form.</p>
        </article>
        <article className="summary-card">
          <span className="card-kicker">Search</span>
          <strong>{filteredCustomers.length}</strong>
          <p>Filtered records match the search box in real time.</p>
        </article>
      </section>

      <section className="crud-layout">
        <article className="detail-card crud-list-panel">
          <div className="toolbar">
            <div>
              <p className="section-kicker">Customer records</p>
              <h2>List and select</h2>
            </div>
            <button type="button" className="secondary-link" onClick={beginCreate}>
              New customer
            </button>
          </div>

          <label className="field">
            <span>Search</span>
            <input
              className="text-input"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email, company, phone, or address"
            />
          </label>

          <div className="customer-list">
            {filteredCustomers.length ? (
              filteredCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className={`customer-row${selectedId === customer.id ? " is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="customer-select"
                    onClick={() => beginEdit(customer)}
                  >
                    <strong>{formatFullName(customer.fullName)}</strong>
                    <span>{customer.email}</span>
                    <span>
                      {customer.company || "No company"} • {formatPhone(customer.phone)}
                    </span>
                    <span>{formatAddress(customer.shippingAddress) || "No shipping address on file"}</span>
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => void handleDelete(customer.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-block">No customers match the current search.</div>
            )}
          </div>
        </article>

        <article className="detail-card crud-form-panel">
          <div className="toolbar">
            <div>
              <p className="section-kicker">Customer form</p>
              <h2>{selectedId ? "Update record" : "Create record"}</h2>
            </div>
            {selectedId ? (
              <button type="button" className="ghost-button" onClick={beginCreate}>
                Clear form
              </button>
            ) : null}
          </div>

          <form className="form-grid" onSubmit={(event) => void handleSubmit(event)}>
            <section className="field field--full form-section">
              <span>Name</span>
              <div className="subform-grid">
                <label className="field">
                  <span>Last name</span>
                  <input
                    className="text-input"
                    value={form.fullName.last}
                    onChange={(event) => setFullNameField("last", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>First name</span>
                  <input
                    className="text-input"
                    value={form.fullName.first}
                    onChange={(event) => setFullNameField("first", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>Middle initial</span>
                  <input
                    className="text-input"
                    value={form.fullName.middleInitial}
                    onChange={(event) => setFullNameField("middleInitial", event.target.value)}
                    maxLength={1}
                  />
                </label>
              </div>
            </section>

            <label className="field">
              <span>Company</span>
              <input
                className="text-input"
                value={form.company}
                onChange={(event) => setForm({ ...form, company: event.target.value })}
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                className="text-input"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
            </label>

            <section className="field field--full form-section">
              <span>Phone</span>
              <div className="subform-grid subform-grid--compact">
                <label className="field">
                  <span>Category</span>
                  <select
                    className="text-input"
                    value={form.phone.category}
                    onChange={(event) => setPhoneField("category", event.target.value)}
                  >
                    <option value="home">home</option>
                    <option value="work">work</option>
                    <option value="cell">cell</option>
                    <option value="fax">fax</option>
                    <option value="other">other</option>
                  </select>
                </label>
                <label className="field">
                  <span>Country code</span>
                  <input
                    className="text-input"
                    value={form.phone.countryCode}
                    onChange={(event) => setPhoneField("countryCode", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>Area code</span>
                  <input
                    className="text-input"
                    value={form.phone.areaCode}
                    onChange={(event) => setPhoneField("areaCode", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>Prefix</span>
                  <input
                    className="text-input"
                    value={form.phone.prefix}
                    onChange={(event) => setPhoneField("prefix", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>Line number</span>
                  <input
                    className="text-input"
                    value={form.phone.lineNumber}
                    onChange={(event) => setPhoneField("lineNumber", event.target.value)}
                    required
                  />
                </label>
                <label className="field">
                  <span>Extension</span>
                  <input
                    className="text-input"
                    value={form.phone.extension}
                    onChange={(event) => setPhoneField("extension", event.target.value)}
                  />
                </label>
              </div>
            </section>

            <label className="field">
              <span>Status</span>
              <select
                className="text-input"
                value={form.status}
                onChange={(event) =>
                  setForm({
                    ...form,
                    status: event.target.value as CustomerMutationInput["status"]
                  })
                }
              >
                <option value="active">active</option>
                <option value="inactive">inactive</option>
                <option value="deletion-requested">deletion-requested</option>
              </select>
            </label>

            <label className="field">
              <span>Preferred language</span>
              <input
                className="text-input"
                value={form.preferredLanguage}
                onChange={(event) => setForm({ ...form, preferredLanguage: event.target.value })}
              />
            </label>

            <label className="field">
              <span>Preferred currency</span>
              <input
                className="text-input"
                value={form.preferredCurrency}
                onChange={(event) => setForm({ ...form, preferredCurrency: event.target.value })}
              />
            </label>

            <section className="field field--full form-section">
              <span>Shipping address</span>
              <div className="subform-grid">
                <label className="field">
                  <span>Address line 1</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.addressLine1}
                    onChange={(event) =>
                      setShippingAddressField("addressLine1", event.target.value)
                    }
                  />
                </label>
                <label className="field">
                  <span>Address line 2</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.addressLine2}
                    onChange={(event) =>
                      setShippingAddressField("addressLine2", event.target.value)
                    }
                  />
                </label>
                <label className="field">
                  <span>City</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.city}
                    onChange={(event) => setShippingAddressField("city", event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Region</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.region}
                    onChange={(event) => setShippingAddressField("region", event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Postal code</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.postalCode}
                    onChange={(event) =>
                      setShippingAddressField("postalCode", event.target.value)
                    }
                  />
                </label>
                <label className="field">
                  <span>Country</span>
                  <input
                    className="text-input"
                    value={form.shippingAddress.country}
                    onChange={(event) => setShippingAddressField("country", event.target.value)}
                  />
                </label>
              </div>
            </section>

            <section className="field field--full form-section">
              <span>Billing address</span>
              <div className="subform-grid">
                <label className="field">
                  <span>Address line 1</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.addressLine1}
                    onChange={(event) =>
                      setBillingAddressField("addressLine1", event.target.value)
                    }
                  />
                </label>
                <label className="field">
                  <span>Address line 2</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.addressLine2}
                    onChange={(event) =>
                      setBillingAddressField("addressLine2", event.target.value)
                    }
                  />
                </label>
                <label className="field">
                  <span>City</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.city}
                    onChange={(event) => setBillingAddressField("city", event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Region</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.region}
                    onChange={(event) => setBillingAddressField("region", event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Postal code</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.postalCode}
                    onChange={(event) => setBillingAddressField("postalCode", event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Country</span>
                  <input
                    className="text-input"
                    value={form.billingAddress.country}
                    onChange={(event) => setBillingAddressField("country", event.target.value)}
                  />
                </label>
              </div>
            </section>

            <label className="field field--full checkbox-row">
              <input
                type="checkbox"
                checked={form.newsletterOptIn}
                onChange={(event) => setForm({ ...form, newsletterOptIn: event.target.checked })}
              />
              <span>Newsletter opt-in</span>
            </label>

            <label className="field field--full">
              <span>Notes</span>
              <textarea
                className="textarea-input"
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
              />
            </label>

            <div className="button-row field--full">
              <button type="submit" className="primary-link">
                {selectedId ? "Save changes" : "Create customer"}
              </button>
              <button type="button" className="ghost-button" onClick={beginCreate}>
                Reset
              </button>
            </div>
          </form>

          {message ? <p className="status-bar success">{message}</p> : null}
          {error ? <p className="status-bar error">{error}</p> : null}
        </article>
      </section>
    </>
  );
}
