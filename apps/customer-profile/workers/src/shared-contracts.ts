/**
 * App: Customer Profile
 * Package: @customer-profile/workers
 * File: shared-contracts.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: WorkerJobSummary
 * Description: Re-exports shared contracts for the @customer-profile/workers workspace.
 */

export interface WorkerJobSummary {
  id: string;
  name: string;
  schedule: string;
  status: "ready" | "placeholder";
  summary: string;
}
