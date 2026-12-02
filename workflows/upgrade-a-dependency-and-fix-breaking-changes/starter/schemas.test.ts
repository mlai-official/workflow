import { describe, expect, it } from "vitest";
import { settingsSchema, validateLogin } from "./src/schemas";

describe("validateLogin", () => {
  it("accepts a valid login", () => {
    expect(validateLogin({ email: "ada@acme.test", password: "correct-horse" }).ok).toBe(true);
  });

  it("reports a missing email", () => {
    const result = validateLogin({ password: "correct-horse" });
    expect(result).toEqual({ ok: false, errors: ["email is required"] });
  });

  it("reports a short password", () => {
    const result = validateLogin({ email: "ada@acme.test", password: "short" });
    expect(result).toEqual({ ok: false, errors: ["password is too short"] });
  });
});

describe("settingsSchema", () => {
  it("accepts theme and flags", () => {
    expect(settingsSchema.safeParse({ theme: "dark", flags: { beta: true } }).success).toBe(true);
  });
});
