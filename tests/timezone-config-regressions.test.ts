import { describe, expect, it } from "vitest";
import { DateKit } from "../src";
import type { DateKitConfig } from "../src";

const unsupportedTimezoneMessage =
  "DateKitConfig.timezone is deprecated and unsupported in DateKit 1.x";

describe("deprecated DateKitConfig.timezone", () => {
  it.each([
    "2024-03-10T06:59:59.999Z",
    "2024-03-10T07:00:00.000Z",
    "2024-11-03T05:59:59.999Z",
    "2024-11-03T06:00:00.000Z",
  ])("rejects America/New_York config across DST boundaries: %s", (date) => {
    expect(
      () => new DateKit(date, { timezone: "America/New_York" })
    ).toThrow(unsupportedTimezoneMessage);
  });

  it("rejects the option even for UTC and empty-string values", () => {
    expect(() => new DateKit(0, { timezone: "UTC" })).toThrow(
      unsupportedTimezoneMessage
    );
    expect(() => new DateKit(0, { timezone: "" })).toThrow(
      unsupportedTimezoneMessage
    );
  });

  it("rejects the option through DateKit.parse", () => {
    const config: DateKitConfig = { timezone: "America/New_York" };

    expect(() => DateKit.parse("2024-03-10 03:00", "YYYY-MM-DD HH:mm", config))
      .toThrow(unsupportedTimezoneMessage);
  });
});
