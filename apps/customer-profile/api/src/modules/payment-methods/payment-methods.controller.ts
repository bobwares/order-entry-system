/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: payment-methods.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PaymentMethodsController
 * Description: Handles payment methods HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";
import { ProfileService } from "../profile/profile.service";

@Controller("payment-methods")
export class PaymentMethodsController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  listPaymentMethods() {
    return this.profileService.readBootstrap().customer.paymentMethods;
  }
}
