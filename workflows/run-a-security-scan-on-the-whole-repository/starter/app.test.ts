import { describe, expect, it } from "vitest";
import { handle } from "./src/app";
import { addNote, openDb } from "./src/db";
import { createSession } from "./src/sessions";

describe("notes api", () => {
  it("rejects requests without a session", async () => {
    const res = await handle(openDb(), { method: "GET", path: "/notes", query: {} });
    expect(res.status).toBe(401);
  });

  it("searches the signed-in user's notes", async () => {
    const db = openDb();
    addNote(db, "ana", "Roadmap", "Q1 goals");
    addNote(db, "ben", "Roadmap draft", "private");
    const res = await handle(db, { method: "GET", path: "/notes", query: { q: "Road" }, cookie: createSession("ana") });
    expect(res.body).toHaveLength(1);
  });

  it("deletes a note", async () => {
    const db = openDb();
    const id = addNote(db, "ana", "Old", "");
    const res = await handle(db, { method: "DELETE", path: `/notes/${id}`, query: {}, cookie: createSession("ana") });
    expect(res.status).toBe(204);
  });

  it("serves an uploaded file", async () => {
    const res = await handle(openDb(), { method: "GET", path: "/files", query: { name: "welcome.txt" }, cookie: createSession("ana") });
    expect(res.body).toContain("Quarterly plan");
  });
});
