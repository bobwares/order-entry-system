# Customer Profile Web Spec: Login

## Purpose

Define the authenticated entry flow for existing customer-profile users in the order entry system web experience.

## Source Inputs

- `../../backend/customer-profile/requirements.md`
- `../../backend/customer-profile/domain-design-document.md`

## UX Goals

- Let an existing customer or administrative user sign in quickly with clear validation.
- Preserve a secure, low-friction path into profile, order-entry, and account-management workflows.
- Surface account state issues early, such as invalid credentials, lockout, or MFA requirements.

## Primary Actors

- Registered customer
- Customer service user acting through the customer-profile workspace
- Administrative user with broader profile search or support access

## Route

- `/login`

## Entry Points

- Public marketing or product landing pages
- Session-expired redirect from authenticated routes
- Deep links to protected customer-profile screens

## Screen Structure

1. Brand / context panel
2. Login form
3. Optional trust or security messaging
4. Links to registration, password reset, privacy policy, and support

## Form Fields

| Field | Required | Notes |
|-------|----------|-------|
| Email or username | Yes | Accepts the credential identifier supported by the authentication service |
| Password | Yes | Masked input with show/hide control |
| Remember this device | Optional | Default off unless policy says otherwise |

## Validation Rules

- Email must match valid format when email mode is used.
- Username must reject leading/trailing whitespace.
- Password is required and must preserve exact user input except for prohibited invisible characters.
- Submission remains blocked until required fields are present.
- Validation errors appear inline and in an accessible summary state.

## Interaction Flow

1. User opens `/login`.
2. User enters email/username and password.
3. System validates required fields client-side.
4. Form submits to the authentication boundary.
5. On success:
   - create authenticated session
   - redirect to the post-login landing page or intended protected route
6. On failure:
   - show non-destructive error feedback
   - preserve identifier field
   - clear password field if policy requires

## Account States

The screen must handle these states explicitly:

- invalid credentials
- locked account
- deactivated account
- MFA required
- password expired
- rate limited
- service unavailable

## Post-Login Destination

Default success destination:

- authenticated customer-profile landing page or workspace home

If the user was intercepted from a protected route:

- redirect back to the original destination after successful authentication

## API / Integration Expectations

- The web layer posts credentials to the authentication service owned by the customer-profile context or delegated identity provider.
- The response returns:
  - session establishment result
  - authenticated user identity
  - role / authorization summary
  - optional MFA challenge metadata
  - optional redirect target

## Security Requirements

- Never log raw passwords in client telemetry.
- Apply rate-limit aware messaging without exposing whether the identifier exists.
- Support MFA challenge handoff when policy requires it.
- Support secure session creation and logout from all authenticated routes.

## Accessibility Requirements

- Full keyboard support
- Proper label association for all fields
- Error messages announced to assistive technologies
- Visible focus states for inputs, buttons, and links

## Open Follow-On Specs

- password reset / recovery
- MFA challenge UX
- account lockout recovery
- session-expiration re-authentication flow
