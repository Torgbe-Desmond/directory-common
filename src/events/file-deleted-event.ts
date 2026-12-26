import { Subjects } from "./subjects";

interface DeleteFileProps {
  fileId: string;
  directoryId: string;
  version: number;
}

export interface FileDeletedEvent {
  subject: Subjects.FileDeleted;
  data: DeleteFileProps[];
}
