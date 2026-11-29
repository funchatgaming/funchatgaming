import { describe, expect, it } from "vitest";
import { buildSupabaseHealthUrl } from "../src/lib/supabase";

describe("buildSupabaseHealthUrl", () => {
  it("returns null for empty input", () => {
    expect(buildSupabaseHealthUrl("")).toBeNull();
  });
  it("returns null for invalid URLs", () => {
    expect(buildSupabaseHealthUrl("not a url")).toBeNull();
    expect(buildSupabaseHealthUrl("ftp://example.com")).toBeNull();
  });
  it("builds the auth health endpoint from a project URL", () => {
    expect(buildSupabaseHealthUrl("https://abc123.supabase.co")).toBe("https://abc123.supabase.co/auth/v1/health");
  });
  it("ignores trailing paths and slashes", () => {
    expect(buildSupabaseHealthUrl("https://abc123.supabase.co/rest/v1/")).toBe("https://abc123.supabase.co/auth/v1/health");
  });
});
