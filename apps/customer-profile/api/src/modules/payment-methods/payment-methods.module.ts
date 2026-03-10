/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: payment-methods.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PaymentMethodsModule
 * Description: Wires the payment methods NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { PaymentMethodsController } from "./payment-methods.controller";

@Module({
  imports: [ProfileModule],
  controllers: [PaymentMethodsController]
})
export class PaymentMethodsModule {}
