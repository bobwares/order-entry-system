/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: privacy.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PrivacyController
 * Description: Handles privacy HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("privacy")
export class PrivacyController {
  constructor(private readonly profileService: ProfileService) {}

  @Get("workflows")
  readWorkflows() {
    return this.profileService.readBootstrap().workerJobs.filter((job) =>
      ["privacy-export", "audit-shipper"].includes(job.id)
    );
  }
}
