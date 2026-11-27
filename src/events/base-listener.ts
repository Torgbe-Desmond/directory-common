import { nanos } from "@nats-io/nats-core";
import type { NatsConnection } from "@nats-io/nats-core";
import { jetstream, AckPolicy, DeliverPolicy } from "@nats-io/jetstream";
import type { JetStreamManager, JsMsg } from "@nats-io/jetstream";
import { ensureStream } from "./ensure-stream";
import { Subjects } from "./subjects";

interface Event {
  subject: Subjects;
  data: any;
}

export abstract class Listener<T extends Event> {
  abstract subject: T["subject"];
  abstract durableName: string;
  abstract streamName: string;
  abstract onMessage(data: T["data"], msg: JsMsg): void | Promise<void>;
  protected ackWait = 5 * 1000;

  constructor(
    protected nc: NatsConnection,
    protected jsm: JetStreamManager,
  ) {}

  // One consumer per service AND subject, e.g. "orders-service-ticket-created"
  private get consumerName() {
    return `${this.durableName}-${String(this.subject).replace(/[.:*>\s]/g, "-")}`;
  }

  private async setupConsumer() {
    await ensureStream(this.jsm, this.streamName, this.subject);

    try {
      await this.jsm.consumers.add(this.streamName, {
        durable_name: this.consumerName,
        filter_subject: this.subject,
        ack_policy: AckPolicy.Explicit,
        deliver_policy: DeliverPolicy.All,
        ack_wait: nanos(this.ackWait),
      });
    } catch (err) {
      // Same name and same subject already exists, so reuse it
      if (!/already exists/i.test((err as Error).message)) throw err;
    }
  }

  async listen() {
    await this.setupConsumer();

    const js = jetstream(this.nc);
    const consumer = await js.consumers.get(this.streamName, this.consumerName);
    const messages = await consumer.consume();

    for await (const m of messages) {
      console.log(`Message received: ${m.subject} / ${this.consumerName}`);
      try {
        await this.onMessage(m.json<T["data"]>(), m);
      } catch (err) {
        console.error("Error handling message:", err);
        // not acked, so JetStream redelivers it after ackWait
      }
    }
  }
}
