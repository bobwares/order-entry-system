/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: order-history.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: OrderHistoryController
 * Description: Handles order history HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("order-history")
export class OrderHistoryController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  listOrderHistory() {
    return this.profileService.readBootstrap().orderHistory;
  }
}
