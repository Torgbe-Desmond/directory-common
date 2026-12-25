import { Subjects } from "./subjects";
interface DeleteFileProps {
    fileId: string;
    directoryId: string;
}
export interface FileDeletedEvent {
    subject: Subjects.FileDeleted;
    data: DeleteFileProps[];
}
export {};
