import { describe, expect, it } from "vitest";
import { getLegacyRedirectTarget } from "../src/lib/legacy-path";

describe("getLegacyRedirectTarget", () => {
  it("ignores non-legacy paths", () => {
    expect(getLegacyRedirectTarget("/dashboard/")).toBeNull();
    expect(getLegacyRedirectTarget("/funchatgamingx/")).toBeNull();
  });
  it("maps the legacy root to /", () => {
    expect(getLegacyRedirectTarget("/funchatgaming")).toBe("/");
    expect(getLegacyRedirectTarget("/funchatgaming/")).toBe("/");
  });
  it("maps deep legacy links and keeps query + hash", () => {
    expect(getLegacyRedirectTarget("/funchatgaming/admin/health/", "?a=1", "#top")).toBe("/admin/health/?a=1#top");
  });
});
