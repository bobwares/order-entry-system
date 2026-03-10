# Customer Profile Web Spec: Registration

## Purpose

Define the web registration flow for creating a new customer-profile account that can later participate in order-entry workflows.

## Source Inputs

- `../../backend/customer-profile/requirements.md`
- `../../backend/customer-profile/domain-design-document.md`

## UX Goals

- Make account creation clear, trustworthy, and low-friction.
- Capture the minimum identity data needed to establish a valid customer profile.
- Separate required registration fields from optional enrichment fields so onboarding stays fast.

## Primary Actors

- New self-service customer
- Assisted onboarding user completing registration with support guidance

## Route

- `/register`

## Screen Structure

1. Intro / account benefits panel
2. Registration form
3. Optional consent and legal copy
4. Link back to login for existing users

## Required Form Fields

| Field | Required | Notes |
|-------|----------|-------|
| First name | Yes | Stored as part of structured full name |
| Last name | Yes | Stored as part of structured full name |
| Email address | Yes | Primary identity and communication channel |
| Phone number | Yes | Structured input aligned to domain phone model |
| Password | Yes | Must meet strength policy |
| Confirm password | Yes | Must match password |

## Optional Fields

| Field | Purpose |
|-------|---------|
| Middle initial | Supports structured full-name capture |
| Preferred language | Drives localization defaults |
| Preferred currency | Drives commercial display defaults |
| Marketing consent | Tracks newsletter / marketing opt-in |

## Validation Rules

- First and last name are required.
- Email must be unique and valid.
- Phone number must be captured in a structured format appropriate to locale.
- Password must satisfy strength policy.
- Confirm password must match password.
- Consent text must be explicit when legal or marketing opt-in is collected.

## Interaction Flow

1. User opens `/register`.
2. User completes identity, contact, and password fields.
3. Client validates required fields and password confirmation.
4. Form submits to registration service.
5. On success:
   - create customer profile
   - optionally create session immediately
   - route to authenticated landing page, onboarding step, or email-verification state
6. On failure:
   - show field-level and form-level errors
   - preserve non-sensitive input
   - require password fields to be re-entered only when policy demands it

## Success Variants

Supported completion patterns:

- direct sign-in after successful registration
- registration complete but email verification required
- registration complete but admin approval required

## API / Integration Expectations

- Web submits a registration command aligned to the customer aggregate creation flow.
- Backend returns:
  - registration result
  - customer identifier
  - session or verification requirement
  - role and next-step metadata

## Security Requirements

- Do not expose whether an email already exists until policy allows it.
- Apply password policy consistently across client and server validation.
- Support anti-automation controls if abuse volume requires them.
- Ensure consent capture is auditable when marketing or privacy terms apply.

## Accessibility Requirements

- Field grouping and labels must remain clear on desktop and mobile.
- Validation feedback must be screen-reader accessible.
- Password requirements must be understandable without color dependence.

## Open Follow-On Specs

- email verification screen
- profile bootstrap / first-login onboarding
- assisted registration flow for customer service teams
- terms-of-service and privacy-consent review flow
