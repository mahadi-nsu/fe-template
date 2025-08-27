import { describe, it, expect } from "vitest";
import { formatDate } from "../date";

describe("formatDate", () => {
  it("formats a Date object with default locale/options", () => {
    const d = new Date("2020-01-15T12:00:00Z");
    const result = formatDate(d);
    // Default: en-US, Jan 15, 2020
    expect(result).toMatch(/Jan|January/);
    expect(result).toMatch(/15/);
    expect(result).toMatch(/2020/);
  });

  it("formats a timestamp number", () => {
    const ts = Date.parse("2021-12-31T00:00:00Z");
    const result = formatDate(ts, "en-GB");
    // en-GB uses day-month-year order; but we assert presence of year
    expect(result).toMatch(/2021/);
  });

  it("formats an ISO string input", () => {
    const result = formatDate("2022-07-04T08:30:00Z", "en-US", {
      year: "2-digit",
      month: "numeric",
      day: "numeric",
    });
    // e.g., 7/4/22
    expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{2}/);
  });

  it("respects custom locale", () => {
    const d = new Date("2020-01-15T12:00:00Z");
    const us = formatDate(d, "en-US");
    const de = formatDate(d, "de-DE");
    expect(us).not.toEqual(de);
  });
});
