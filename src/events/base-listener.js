"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Listener = void 0;
const nats_core_1 = require("@nats-io/nats-core");
const jetstream_1 = require("@nats-io/jetstream");
const ensure_stream_1 = require("./ensure-stream");
class Listener {
    nc;
    jsm;
    ackWait = 5 * 1000;
    constructor(nc, jsm) {
        this.nc = nc;
        this.jsm = jsm;
    }
    // One consumer per service AND subject, e.g. "orders-service-ticket-created"
    get consumerName() {
        return `${this.durableName}-${String(this.subject).replace(/[.:*>\s]/g, "-")}`;
    }
    async setupConsumer() {
        await (0, ensure_stream_1.ensureStream)(this.jsm, this.streamName, this.subject);
        try {
            await this.jsm.consumers.add(this.streamName, {
                durable_name: this.consumerName,
                filter_subject: this.subject,
                ack_policy: jetstream_1.AckPolicy.Explicit,
                deliver_policy: jetstream_1.DeliverPolicy.All,
                ack_wait: (0, nats_core_1.nanos)(this.ackWait),
            });
        }
        catch (err) {
            // Same name and same subject already exists, so reuse it
            if (!/already exists/i.test(err.message))
                throw err;
        }
    }
    async listen() {
        await this.setupConsumer();
        const js = (0, jetstream_1.jetstream)(this.nc);
        const consumer = await js.consumers.get(this.streamName, this.consumerName);
        const messages = await consumer.consume();
        for await (const m of messages) {
            console.log(`Message received: ${m.subject} / ${this.consumerName}`);
            try {
                await this.onMessage(m.json(), m);
            }
            catch (err) {
                console.error("Error handling message:", err);
                // not acked, so JetStream redelivers it after ackWait
            }
        }
    }
}
exports.Listener = Listener;
