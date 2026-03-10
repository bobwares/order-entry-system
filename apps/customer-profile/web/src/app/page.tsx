/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: page.tsx
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: default, HomePage
 * Description: Renders the home page for the web workspace.
 */

import { CustomerCrudApp } from "@/features/customers/customer-crud-app";

/** Renders the default customer profile workspace route. */
export default function HomePage(): React.ReactElement {
  return (
    <main className="page-shell">
      <CustomerCrudApp />
    </main>
  );
}
