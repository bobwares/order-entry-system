/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: addresses.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AddressesModule
 * Description: Wires the addresses NestJS module.
 */

import { Module } from "@nestjs/common";
import { ProfileModule } from "../profile/profile.module";
import { AddressesController } from "./addresses.controller";

@Module({
  imports: [ProfileModule],
  controllers: [AddressesController]
})
export class AddressesModule {}
