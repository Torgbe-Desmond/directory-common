import type { NatsConnection } from "@nats-io/nats-core";
import type { JetStreamManager, JsMsg } from "@nats-io/jetstream";
import { Subjects } from "./subjects";
interface Event {
    subject: Subjects;
    data: any;
}
export declare abstract class Listener<T extends Event> {
    protected nc: NatsConnection;
    protected jsm: JetStreamManager;
    abstract subject: T["subject"];
    abstract durableName: string;
    abstract streamName: string;
    abstract onMessage(data: T["data"], msg: JsMsg): void | Promise<void>;
    protected ackWait: number;
    constructor(nc: NatsConnection, jsm: JetStreamManager);
    private get consumerName();
    private setupConsumer;
    listen(): Promise<void>;
}
export {};
