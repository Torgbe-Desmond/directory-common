import { Subjects } from "./subjects";

export interface DeleteCloudinaryFileEvent {
  subject: Subjects.DeleteCloudinaryFile;
  data: {
    directoryId: string;
    fileId: string;
    publicId: string;
    userId: string;
  }[];
}
