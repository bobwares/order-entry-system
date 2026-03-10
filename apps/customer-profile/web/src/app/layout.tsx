/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: layout.tsx
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: default, RootLayout, metadata
 * Description: Defines the root application layout for the web workspace.
 */

import type { Metadata } from "next";
import "./globals.css";

/** Defines static metadata for the customer profile app shell. */
export const metadata: Metadata = {
  title: "Customer Profile",
  description: "Customer profile command center for the order-entry system."
};

/** Wraps the web workspace in the shared document shell. */
export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>): React.ReactElement {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
