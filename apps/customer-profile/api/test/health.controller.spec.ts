/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: health.controller.spec.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Verifies Health.controller behavior.
 */

import { HealthController } from "../src/health.controller";

describe("HealthController", () => {
  it("returns an ok payload", () => {
    const controller = new HealthController();
    const result = controller.status();

    expect(result.status).toBe("ok");
    expect(result.service).toBe("customer-profile-api");
    expect(result.boundedContext).toBe("Customer Management");
    expect(result.surfaces).toHaveLength(4);
    expect(result.timestamp).toEqual(expect.any(String));
  });
});
