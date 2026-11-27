import { jetstream } from "@nats-io/jetstream";
import type { NatsConnection } from "@nats-io/nats-core";
import type { JetStreamManager } from "@nats-io/jetstream";
import { ensureStream } from "./ensure-stream";
import { Subjects } from "./subjects";

interface Event {
  subject: Subjects;
  data: any;
}

export abstract class Publisher<T extends Event> {
  abstract subject: T["subject"];
  abstract streamName: string;

  constructor(
    protected nc: NatsConnection,
    protected jsm: JetStreamManager,
  ) {}

  async setup() {
    await ensureStream(this.jsm, this.streamName, this.subject);
  }

  async publish(data: T["data"]): Promise<void> {
    await this.setup();

    const js = jetstream(this.nc);
    await js.publish(this.subject, JSON.stringify(data));
    console.log(`Event published to subject ${this.subject}`);
  }
}
