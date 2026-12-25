import type { NatsConnection } from "@nats-io/nats-core";
import type { JetStreamManager } from "@nats-io/jetstream";
import { Subjects } from "./subjects";
interface Event {
    subject: Subjects;
    data: any;
}
export declare abstract class Publisher<T extends Event> {
    protected nc: NatsConnection;
    protected jsm: JetStreamManager;
    abstract subject: T["subject"];
    abstract streamName: string;
    constructor(nc: NatsConnection, jsm: JetStreamManager);
    setup(): Promise<void>;
    publish(data: T["data"]): Promise<void>;
}
export {};
