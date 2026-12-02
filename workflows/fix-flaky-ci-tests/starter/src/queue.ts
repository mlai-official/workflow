export type Job = () => Promise<void>;

// Runs one job per tick. The next tick is scheduled only after the job settles.
export class JobQueue {
  private jobs: Job[] = [];
  private running = false;
  done = 0;

  add(job: Job): void {
    this.jobs.push(job);
    if (!this.running) {
      this.running = true;
      setTimeout(() => void this.tick(), 1);
    }
  }

  private async tick(): Promise<void> {
    const job = this.jobs.shift();
    if (!job) {
      this.running = false;
      return;
    }
    try {
      await job();
      this.done += 1;
    } finally {
      setTimeout(() => void this.tick(), 1);
    }
  }
}
