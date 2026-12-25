"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Publisher = void 0;
const jetstream_1 = require("@nats-io/jetstream");
const ensure_stream_1 = require("./ensure-stream");
class Publisher {
    nc;
    jsm;
    constructor(nc, jsm) {
        this.nc = nc;
        this.jsm = jsm;
    }
    async setup() {
        await (0, ensure_stream_1.ensureStream)(this.jsm, this.streamName, this.subject);
    }
    async publish(data) {
        await this.setup();
        const js = (0, jetstream_1.jetstream)(this.nc);
        await js.publish(this.subject, JSON.stringify(data));
        console.log(`Event published to subject ${this.subject}`);
    }
}
exports.Publisher = Publisher;
