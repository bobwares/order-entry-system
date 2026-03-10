/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: next.config.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Configures Next.js for the web workspace.
 */

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: ["@customer-profile/shared"]
};

export default nextConfig;
