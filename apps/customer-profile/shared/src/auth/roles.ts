/**
 * App: Customer Profile
 * Package: @customer-profile/shared
 * File: roles.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: actorRoles, ActorRole
 * Description: Declares supported actor roles across customer profile surfaces.
 */

/** Enumerates the actor roles recognized across customer profile surfaces. */
export const actorRoles = ["customer", "admin", "support", "worker"] as const;

export type ActorRole = (typeof actorRoles)[number];
