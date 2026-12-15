import { createRequire } from "node:module";
import type { DatabaseSync as Db } from "node:sqlite";

// Loaded with require so that vitest 2 can resolve the built-in node:sqlite module.
const { DatabaseSync } = createRequire(import.meta.url)("node:sqlite") as typeof import("node:sqlite");
type DatabaseSync = Db;

export interface Note {
  id: number;
  owner: string;
  title: string;
  body: string;
}

export function openDb(): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE notes (id INTEGER PRIMARY KEY, owner TEXT, title TEXT, body TEXT)");
  return db;
}

export function addNote(db: DatabaseSync, owner: string, title: string, body: string): number {
  const result = db.prepare("INSERT INTO notes (owner, title, body) VALUES (?, ?, ?)").run(owner, title, body);
  return Number(result.lastInsertRowid);
}

export function searchNotes(db: DatabaseSync, owner: string, term: string): Note[] {
  const sql = `SELECT * FROM notes WHERE owner = '${owner}' AND title LIKE '%${term}%'`;
  return db.prepare(sql).all() as unknown as Note[];
}

export function deleteNote(db: DatabaseSync, id: number): boolean {
  return db.prepare("DELETE FROM notes WHERE id = ?").run(id).changes > 0;
}
