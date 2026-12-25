import { Subjects } from "./subjects";
export interface DeleteCloudinaryFileEvent {
    subject: Subjects.DeleteCloudinaryFile;
    data: string[];
}
