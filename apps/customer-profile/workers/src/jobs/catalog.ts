/**
 * App: Customer Profile
 * Package: @customer-profile/workers
 * File: catalog.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: workerJobCatalog
 * Description: Defines worker job metadata for catalog synchronization.
 */

import type { WorkerJobSummary } from "../shared-contracts";

export const workerJobCatalog: WorkerJobSummary[] = [
  {
    id: "outbox-dispatch",
    name: "Outbox Dispatch",
    schedule: "every 30s",
    status: "ready",
    summary: "Pushes customer-profile domain events to downstream contexts."
  },
  {
    id: "order-history-sync",
    name: "Order History Sync",
    schedule: "every 5m",
    status: "ready",
    summary: "Refreshes the order-history read model consumed by the profile shell."
  },
  {
    id: "privacy-export",
    name: "Privacy Export",
    schedule: "on demand",
    status: "ready",
    summary: "Executes export and deletion requests behind auditable worker orchestration."
  },
  {
    id: "audit-shipper",
    name: "Audit Shipper",
    schedule: "every 60s",
    status: "placeholder",
    summary: "Routes access and mutation events to the configured audit sink."
  }
];
