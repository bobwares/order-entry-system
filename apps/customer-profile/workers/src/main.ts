/**
 * App: Customer Profile
 * Package: @customer-profile/workers
 * File: main.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Starts the worker runtime and logs scheduled jobs.
 */

import { workerJobCatalog } from "./jobs/catalog.js";

const startedAt = new Date().toISOString();

console.log(`[customer-profile-workers] booted at ${startedAt}`);

for (const job of workerJobCatalog) {
  console.log(
    `[customer-profile-workers] ${job.name} (${job.id}) -> ${job.schedule} [${job.status}]`
  );
}
