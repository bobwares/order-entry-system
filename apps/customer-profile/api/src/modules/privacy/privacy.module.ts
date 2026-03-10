/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: privacy.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PrivacyModule
 * Description: Wires the privacy NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { PrivacyController } from "./privacy.controller";

@Module({
  imports: [ProfileModule],
  controllers: [PrivacyController]
})
export class PrivacyModule {}
