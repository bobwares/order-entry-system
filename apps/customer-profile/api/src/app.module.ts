/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: app.module.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: AppModule
 * Description: Composes the root NestJS application module.
 */

import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AddressesModule } from "./modules/addresses/addresses.module";
import { AdminModule } from "./modules/admin/admin.module";
import { AuthenticationModule } from "./modules/authentication/authentication.module";
import { CustomersModule } from "./modules/customers/customers.module";
import { OrderHistoryModule } from "./modules/order-history/order-history.module";
import { PaymentMethodsModule } from "./modules/payment-methods/payment-methods.module";
import { PreferencesModule } from "./modules/preferences/preferences.module";
import { PrivacyModule } from "./modules/privacy/privacy.module";
import { ProfileModule } from "./modules/profile/profile.module";
import { RegistrationModule } from "./modules/registration/registration.module";
import { HealthController } from "./health.controller";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env", "../.env"]
    }),
    CustomersModule,
    RegistrationModule,
    AuthenticationModule,
    ProfileModule,
    AddressesModule,
    PaymentMethodsModule,
    PreferencesModule,
    OrderHistoryModule,
    AdminModule,
    PrivacyModule
  ],
  controllers: [HealthController]
})
export class AppModule {}
