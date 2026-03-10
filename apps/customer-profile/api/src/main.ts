/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: main.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: bootstrap
 * Description: Defines Main for the @customer-profile/api workspace.
 */

import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

/** Boots the NestJS API with environment-driven CORS configuration. */
export async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const port = Number(config.get<string>("PORT") ?? "3001");
  const allowedOrigins = (
    config.get<string>("WEB_URL") ?? "http://localhost:3000,http://localhost:3100"
  )
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  app.enableCors({ origin: allowedOrigins });

  await app.listen(port);
}

void bootstrap();
