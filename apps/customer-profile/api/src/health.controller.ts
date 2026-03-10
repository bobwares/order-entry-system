/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: health.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: HealthController
 * Description: Exposes the API health endpoint.
 */

import { Controller, Get } from "@nestjs/common";
import { buildHealthResponse } from "./modules/profile/profile.fixture";
import type { HealthResponse } from "./shared-contracts";

@Controller("health")
export class HealthController {
  @Get()
  status(): HealthResponse {
    return buildHealthResponse();
  }
}
