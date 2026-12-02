import { describe, expect, it } from "vitest";
import { JobQueue } from "./src/queue";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

describe("JobQueue", () => {
  it("processes three jobs", async () => {
    const queue = new JobQueue();
    for (let i = 0; i < 3; i++) queue.add(() => sleep(2));
    await sleep(10);
    expect(queue.done).toBe(3);
  });

  it("starts empty", () => {
    expect(new JobQueue().done).toBe(0);
  });
});
