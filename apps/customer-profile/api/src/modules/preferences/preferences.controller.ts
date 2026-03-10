/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: preferences.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PreferencesController
 * Description: Handles preferences HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("preferences")
export class PreferencesController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  readPreferences() {
    return this.profileService.readBootstrap().customer.preferences;
  }
}
