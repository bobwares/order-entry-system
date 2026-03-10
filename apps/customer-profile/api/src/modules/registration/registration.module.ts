/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: registration.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: RegistrationModule
 * Description: Wires the registration NestJS module.
 */

import { Module } from "@nestjs/common";
import { RegistrationController } from "./registration.controller";

@Module({
  controllers: [RegistrationController]
})
export class RegistrationModule {}
