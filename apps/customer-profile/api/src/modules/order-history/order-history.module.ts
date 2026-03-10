/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: order-history.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: OrderHistoryModule
 * Description: Wires the order history NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { OrderHistoryController } from "./order-history.controller";

@Module({
  imports: [ProfileModule],
  controllers: [OrderHistoryController]
})
export class OrderHistoryModule {}
