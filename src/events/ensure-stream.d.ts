import type { JetStreamManager } from "@nats-io/jetstream";
export declare function ensureStream(jsm: JetStreamManager, name: string, subject: string): Promise<void>;
