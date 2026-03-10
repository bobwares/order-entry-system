/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: admin.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AdminModule
 * Description: Wires the admin NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { AdminController } from "./admin.controller";

@Module({
  imports: [ProfileModule],
  controllers: [AdminController]
})
export class AdminModule {}
