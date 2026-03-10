/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: registration.controller.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: RegistrationController
 * Description: Handles registration HTTP routes for the API workspace.
 */

import { Controller, Get } from "@nestjs/common";

@Controller("registration")
export class RegistrationController {
  @Get("blueprint")
  readBlueprint() {
    return {
      fields: [
        "fullName.last",
        "fullName.first",
        "email",
        "phone.category",
        "phone.countryCode",
        "phone.areaCode",
        "phone.prefix",
        "phone.lineNumber",
        "password"
      ],
      optionalFields: [
        "fullName.middleInitial",
        "phone.extension",
        "dateOfBirth",
        "gender",
        "preferredLanguage"
      ],
      activation: "Email or SMS verification shell",
      notes: [
        "Email uniqueness is enforced before account activation.",
        "Password policy belongs at the application boundary before aggregate mutation."
      ]
    };
  }
}
