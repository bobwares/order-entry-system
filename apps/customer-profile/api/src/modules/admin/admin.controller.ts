/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: admin.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AdminController
 * Description: Handles admin HTTP routes for the API workspace.
 */

import { Controller, Get, Query } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("admin")
export class AdminController {
  constructor(private readonly profileService: ProfileService) {}

  @Get("search")
  searchCustomers(@Query("query") query = "") {
    const payload = this.profileService.readBootstrap();

    if (!query.trim()) {
      return payload.adminHighlights;
    }

    const normalizedQuery = query.toLowerCase();
    return payload.capabilities.filter(
      (capability) =>
        capability.title.toLowerCase().includes(normalizedQuery) ||
        capability.summary.toLowerCase().includes(normalizedQuery)
    );
  }
}
