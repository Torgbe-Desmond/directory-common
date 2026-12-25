import { Subjects } from "./subjects";
export interface FileCreatedEvent {
    subject: Subjects.FileCreated;
    data: {
        name: string;
        url: string;
        directoryId: string;
        userId: string;
        mimetype: string;
        size: number;
        publicId: string;
        resourceType: "image" | "video" | "raw" | "auto";
    };
}
