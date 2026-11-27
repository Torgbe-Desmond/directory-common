import { StorageType } from "@nats-io/jetstream";
import type { JetStreamManager } from "@nats-io/jetstream";

export async function ensureStream(
  jsm: JetStreamManager,
  name: string,
  subject: string,
) {
  try {
    const info = await jsm.streams.info(name);
    const subjects = info.config.subjects ?? [];

    // Stream exists: only add this subject if it isn't covered yet
    if (!subjects.includes(subject)) {
      await jsm.streams.update(name, { subjects: [...subjects, subject] });
    }
  } catch (err) {
    if ((err as Error).name !== "StreamNotFoundError") throw err;

    await jsm.streams.add({
      name,
      subjects: [subject],
      storage: StorageType.File,
    });
  }
}
