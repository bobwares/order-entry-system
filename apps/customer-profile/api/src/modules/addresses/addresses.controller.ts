/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: addresses.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AddressesController
 * Description: Handles addresses HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("addresses")
export class AddressesController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  listAddresses() {
    return this.profileService.readBootstrap().customer.addresses;
  }
}
