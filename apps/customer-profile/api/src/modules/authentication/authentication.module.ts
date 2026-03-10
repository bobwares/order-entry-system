/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: authentication.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AuthenticationModule
 * Description: Wires the authentication NestJS module.
 */

import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller";

@Module({
  controllers: [AuthenticationController]
})
export class AuthenticationModule {}
