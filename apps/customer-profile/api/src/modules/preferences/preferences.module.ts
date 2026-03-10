/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: preferences.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: PreferencesModule
 * Description: Wires the preferences NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { PreferencesController } from "./preferences.controller";

@Module({
  imports: [ProfileModule],
  controllers: [PreferencesController]
})
export class PreferencesModule {}
