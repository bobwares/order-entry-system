/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: profile.service.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: ProfileService
 * Description: Implements profile application logic for the API workspace.
 */

import { Injectable } from "@nestjs/common";
import type { CustomerProfileBootstrap } from "../../shared-contracts";
import { buildCustomerProfileBootstrap } from "./profile.fixture";

@Injectable()
export class ProfileService {
  readBootstrap(): CustomerProfileBootstrap {
    return buildCustomerProfileBootstrap();
  }
}
