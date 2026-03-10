/**
 * App: Customer Profile
 * Package: @customer-profile/api
 * File: profile.service.spec.ts
 * Version: 0.1.0
 * Turns: 10
 * Author: AI Coding Agent (GPT-5)
 * Date: 2026-03-09T23:39:31Z
 * Exports: none
 * Description: Verifies Profile.service behavior.
 */

import { ProfileService } from "../src/modules/profile/profile.service";

describe("ProfileService", () => {
  it("returns a typed bootstrap payload for the customer-profile shell", () => {
    const service = new ProfileService();
    const payload = service.readBootstrap();

    expect(payload.application.name).toBe("customer-profile");
    expect(payload.customer.fullName).toMatchObject({
      first: "Avery",
      last: "Thompson"
    });
    expect(payload.customer.phone).toMatchObject({
      category: "work",
      areaCode: "312"
    });
    expect(payload.capabilities).toHaveLength(9);
    expect(payload.orderHistory[0]?.id).toBe("SO-20488");
    expect(payload.workerJobs.map((job) => job.id)).toContain("privacy-export");
  });
});
