/**
 * App: Landing Page
 * Package: landing-page
 * File: utils.ts
 * Version: 0.1.0
 * Turns: 11
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-10T01:49:38Z
 * Exports: cn
 * Description: Provides small utility helpers shared across UI components.
 */

/** Joins truthy class names into a single space-delimited string. */
export function cn(...classNames: Array<string | false | null | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}
