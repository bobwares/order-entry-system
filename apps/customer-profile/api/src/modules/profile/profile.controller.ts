/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: profile.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: ProfileController
 * Description: Handles profile HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import type { CustomerProfileBootstrap } from "../../shared-contracts";
import { ProfileService } from "./profile.service";

@Controller("profile")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get("bootstrap")
  readBootstrap(): CustomerProfileBootstrap {
    return this.profileService.readBootstrap();
  }
}
