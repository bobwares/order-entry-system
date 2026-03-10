/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: authentication.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AuthenticationController
 * Description: Handles authentication HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";

@Controller("authentication")
export class AuthenticationController {
  @Get("blueprint")
  readBlueprint() {
    return {
      identifiers: ["email", "username"],
      mfa: ["email-otp", "sms-otp"],
      lockoutPolicy: "Placeholder shell for failed-attempt and recovery policy",
      notes: [
        "Authentication is isolated behind its own module so it can move to a dedicated provider later."
      ]
    };
  }
}
