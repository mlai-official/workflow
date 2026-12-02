import { describe, expect, it } from "vitest";
import { SessionStore } from "./src/session-store";
import { login } from "./src/auth";

describe("login", () => {
  it("login returns 200", () => {
    const store = new SessionStore();
    const result = login(store, "ada@acme.test", "correct-horse");
    expect(result.status).toBe(200);
  });

  it("wrong password returns 401", () => {
    const store = new SessionStore();
    expect(login(store, "ada@acme.test", "nope").status).toBe(401);
  });

  it("missing password returns 400", () => {
    const store = new SessionStore();
    expect(login(store, "ada@acme.test", "").status).toBe(400);
  });
});
