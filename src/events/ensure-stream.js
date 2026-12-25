"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureStream = void 0;
const jetstream_1 = require("@nats-io/jetstream");
async function ensureStream(jsm, name, subject) {
    try {
        const info = await jsm.streams.info(name);
        const subjects = info.config.subjects ?? [];
        // Stream exists: only add this subject if it isn't covered yet
        if (!subjects.includes(subject)) {
            await jsm.streams.update(name, { subjects: [...subjects, subject] });
        }
    }
    catch (err) {
        if (err.name !== "StreamNotFoundError")
            throw err;
        await jsm.streams.add({
            name,
            subjects: [subject],
            storage: jetstream_1.StorageType.File,
        });
    }
}
exports.ensureStream = ensureStream;
