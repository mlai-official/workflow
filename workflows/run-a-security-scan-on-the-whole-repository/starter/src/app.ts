import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { config } from "./config";
import { deleteNote, searchNotes } from "./db";
import { userFromCookie } from "./sessions";

export interface Request {
  method: string;
  path: string;
  query: Record<string, string>;
  cookie?: string;
}

export interface Response {
  status: number;
  body: unknown;
}

export async function handle(db: DatabaseSync, req: Request): Promise<Response> {
  const user = userFromCookie(req.cookie);
  if (!user) return { status: 401, body: { error: "sign in first" } };

  if (req.method === "GET" && req.path === "/notes") {
    return { status: 200, body: searchNotes(db, user, req.query.q ?? "") };
  }

  if (req.method === "DELETE" && req.path.startsWith("/notes/")) {
    const id = Number(req.path.split("/")[2]);
    return deleteNote(db, id) ? { status: 204, body: null } : { status: 404, body: null };
  }

  if (req.method === "GET" && req.path === "/files") {
    const file = await readFile(join(config.uploadDir, req.query.name ?? ""), "utf8");
    return { status: 200, body: file };
  }

  return { status: 404, body: null };
}
