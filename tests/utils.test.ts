import { describe, expect, it } from "vitest";
import { clamp, formatNumber, formatPercent, initials, quotaPercent } from "../src/lib/utils";

describe("formatNumber", () => {
  it("formats small numbers", () => {
    expect(formatNumber(42)).toBe("42");
  });
  it("formats thousands", () => {
    expect(formatNumber(1500)).toBe("1.5K");
    expect(formatNumber(1000)).toBe("1K");
  });
  it("formats millions", () => {
    expect(formatNumber(1_240_000)).toBe("1.2M");
  });
});

describe("formatPercent", () => {
  it("adds plus sign for positive values", () => {
    expect(formatPercent(18.2)).toBe("+18.2%");
  });
  it("keeps minus for negative values", () => {
    expect(formatPercent(-2.5)).toBe("-2.5%");
  });
});

describe("clamp", () => {
  it("clamps below min and above max", () => {
    expect(clamp(-5, 0, 100)).toBe(0);
    expect(clamp(150, 0, 100)).toBe(100);
    expect(clamp(50, 0, 100)).toBe(50);
  });
});

describe("quotaPercent", () => {
  it("computes usage percent", () => {
    expect(quotaPercent(6200, 10000)).toBe(62);
    expect(quotaPercent(0, 10000)).toBe(0);
    expect(quotaPercent(12000, 10000)).toBe(100);
  });
  it("handles zero limit", () => {
    expect(quotaPercent(10, 0)).toBe(0);
  });
});

describe("initials", () => {
  it("builds initials from a name", () => {
    expect(initials("Demo Owner")).toBe("DO");
    expect(initials("PixelRider")).toBe("P");
  });
});
