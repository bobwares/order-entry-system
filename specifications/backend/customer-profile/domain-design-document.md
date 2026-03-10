# **Domain-Driven Design (DDD)** 

This organizes the domain model using core DDD concepts: **Bounded Context**, **Ubiquitous Language**, **Aggregates**, **Entities**, **Value Objects**, **Domain Events**, **Repositories**, and **Domain Services**.

### 1. Bounded Context Definition

**Bounded Context Name**: Customer Management (or Customer Profile / Identity Context)

**Purpose**  
This context owns all concepts, rules, and lifecycle related to customer identity, personal information, preferences, addresses, stored payment instruments, and profile-level history visibility. It provides a consistent model for "who the customer is" and how they manage their own data.

**Relation to other contexts**
- Integrates with **Order Placement / Order Entry Context** (via Customer ID reference and read-model data for auto-fill)
- May publish domain events to **Order Context**, **Notification Context**, or **Marketing Context**
- Does **not** own Orders themselves (Orders live in a separate bounded context with their own aggregates)

**Ubiquitous Language examples** (shared with domain experts):
- Customer, Profile, Registered Customer, Guest Checkout (if supported), Address, Postal Address, Default Shipping Address, Default Billing Address, Full Name, Home Phone, Work Phone, Cell Phone, Payment Method, Preference, Opt-in, Profile Update, Deactivation

### 2. Core Aggregates

#### Primary Aggregate: Customer Aggregate
- **Aggregate Root**: Customer (Entity)
- **Purpose**: Encapsulates the consistency boundary for everything that defines "this person/company as our customer". All changes to profile-related data go through the Customer root to enforce invariants.

**Entities inside the Aggregate**
- Customer (root) — has unique CustomerId
- Address (child entity) — has its own local identity (e.g. AddressId within the Customer)
    - Multiple addresses allowed
    - Can mark one as DefaultShippingAddress / DefaultBillingAddress
    - Stores a full postal address structure: `addressLine1`, `addressLine2`, `city`, `region`, `postalCode`, `country`

**Value Objects inside the Aggregate**
- FullName (`last`, `first`, `middleInitial`)
- EmailAddress (with validation & normalization)
- PhoneNumber (`category`, `countryCode`, `areaCode`, `prefix`, `lineNumber`, `extension`)
- PostalAddress (`addressLine1`, `addressLine2`, `city`, `region`, `postalCode`, `country`)
- PasswordHash (never exposed)
- DateOfBirth
- Gender (or GenderIdentity as enum/VO)
- PreferredLanguage
- PreferredCurrency
- MarketingPreferences (newsletter opt-in, sms opt-in, personalized offers flag)
- NotificationPreferences (order confirmation channel, etc.)
- PaymentMethodSnapshot (masked card info, type, expiration month/year, last4, payment provider token) — stored as VO or small entity depending on complexity

**Invariants enforced by the Customer aggregate root**
- Must have at least one valid EmailAddress or PhoneNumber
- At most one default shipping address
- At most one default billing address
- FullName must contain `last` and `first`; `middleInitial` is optional but limited to one character
- PhoneNumber category must be one of `home`, `work`, `cell`, `fax`, or `other`
- PhoneNumber must be stored in structured parts (`countryCode`, `areaCode`, `prefix`, `lineNumber`) and may include an optional `extension`
- Password must meet strength policy when changed
- Cannot add duplicate addresses (structural equality across the full postal-address fields)
- Address capture uses explicit postal-address fields rather than a single free-form string; fulfillment or compliance workflows can apply stricter completeness rules when needed
- Payment methods must pass basic Luhn / format checks
- Deactivation reason required when deactivating

**Behavior (domain methods on Customer root)**
- RegisterNewCustomer(…)
- ChangePersonalDetails(…)
- AddAddress(AddressData)
- UpdateAddress(AddressId, newData)
- RemoveAddress(AddressId)
- SetDefaultShippingAddress(AddressId)
- SetDefaultBillingAddress(AddressId)
- AddPaymentMethod(PaymentMethodData)
- RemovePaymentMethod(PaymentMethodId)
- ChangePassword(old, new)
- UpdatePreferences(MarketingPreferences, NotificationPreferences)
- Deactivate(reason)
- RequestDeletion() → raises ProfileDeletionRequested event

#### Logical Schema (aggregate view)

```text
Customer
  id: CustomerId
  fullName: FullName
    last: string
    first: string
    middleInitial: string
  email: EmailAddress
  phone: PhoneNumber
    category: home | work | cell | fax | other
    countryCode: string
    areaCode: string
    prefix: string
    lineNumber: string
    extension: string
  addresses: Address[]
    id: AddressId
    type: shipping | billing
    postalAddress: PostalAddress
      addressLine1: string
      addressLine2: string
      city: string
      region: string
      postalCode: string
      country: string
    isDefault: boolean
```

This schema replaces the earlier flattened string fields for `fullName`, `phone`, and address capture. The application boundary should now collect and persist these structures explicitly rather than a single free-form text input.

#### Secondary / Supporting Aggregates (if needed)

- **CustomerAuthentication Aggregate** (sometimes separated for security/scale reasons)
    - Root: AuthenticationIdentity
    - Contains: credentials, MFA settings, last login, failed attempts, lockout status

- **CustomerConsent Aggregate** (if heavy GDPR/CCPA tracking)
    - Root: ConsentRecord
    - Tracks explicit consents with timestamps and versions

For most order-entry systems, the single **Customer Aggregate** is sufficient.

### 3. Domain Events (raised by the Customer Aggregate)

- CustomerRegistered
- CustomerProfileUpdated
- AddressAdded / AddressUpdated / AddressRemoved
- DefaultAddressChanged
- PaymentMethodAdded / PaymentMethodRemoved
- PreferencesChanged
- CustomerDeactivated
- ProfileDeletionRequested
- PasswordChanged

These events can be consumed by other contexts (e.g., Order context can react to DefaultAddressChanged to update draft orders).

### 4. Repositories

- **CustomerRepository**
    - GetById(CustomerId)
    - GetByEmail(EmailAddress)
    - Add(Customer)
    - Update(Customer) — usually via save on the aggregate root
    - ExistsByEmail(…)

- **Optional read-model repositories** (for performance in order entry):
    - CustomerSummaryReadRepository (id, name, default addresses, masked payment methods)

### 5. Domain Services (when logic doesn't naturally fit in aggregate)

- CustomerRegistrationService (coordinates email uniqueness check, password hashing, welcome event)
- AuthenticationService (login, MFA verification, token issuance — often lives closer to infrastructure)
- ProfilePrivacyService (handles data export / erasure requests per GDPR/CCPA)

### 6. Tactical Mapping to Original Requirements

| Original Requirement                  | DDD Element                              | Notes / Location                          |
|---------------------------------------|------------------------------------------|--------------------------------------------|
| Customer Registration                 | Customer.RegisterNewCustomer(…)         | Factory method or domain service           |
| Profile Authentication                | AuthenticationService + Customer methods | Often integrates with external identity provider |
| Profile Viewing                       | CustomerRepository → Customer → read properties | Expose read-model or DTO                   |
| Profile Editing                       | Customer.ChangePersonalDetails(…), etc.  | All via root methods                       |
| Address Management                    | Customer.AddAddress(…), SetDefault…     | Address as child entity                    |
| Payment Information Storage           | Customer.AddPaymentMethod(…)             | Encrypted, PCI-compliant storage           |
| Order History Integration             | Reference to Order Context (not owned)  | Read-model or anti-corruption layer        |
| Preference Settings                   | Customer.UpdatePreferences(…)            | Value Object                               |
| Profile Search & Admin Access         | Admin-facing query service / repository | Outside core domain (application layer)    |
| Profile Deactivation/Deletion         | Customer.Deactivate(…), RequestDeletion()| Raises domain event                        |
| Data Validation                       | Value Objects + aggregate invariants    | EmailAddress VO, structured FullName / PhoneNumber / PostalAddress validation, password policy, etc. |
| Integration with Order Entry          | Anti-corruption layer / published events| Customer ID + read-model projection        |

### 7. Non-Functional Aspects in DDD View

- **Consistency boundary** → Customer Aggregate ensures transactional consistency for profile changes
- **Eventual consistency** → Between contexts (profile → orders) via domain events
- **Security & Privacy** → Handled via domain policies + infrastructure (encryption, audit logging via domain events or decorators)
- **Scalability** → Customer Aggregate kept small → supports high read volume via read models / cache

This structure keeps the model focused, expressive, and maintainable while aligning closely with business rules around customer identity and self-service in an order-entry system.

Let me know which part (e.g. code structure, event storming, anti-corruption layer for orders, CQRS integration) you'd like to expand next.
