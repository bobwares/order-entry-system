/**
 * App: Customer Profile
 * Package: @customer-profile/web
 * File: setup.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Configures the web test environment.
 */

import "@testing-library/dom";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
