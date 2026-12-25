import { Subjects } from "./subjects";
export interface CreateDirectoryEvent {
    subject: Subjects.DirectoryCreated;
    data: {
        userId: string;
    };
}
