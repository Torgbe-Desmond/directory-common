import { Subjects } from "./subjects";

export interface FileDeletedEvent {
  subject: Subjects.FileDeleted;
  data: {
    directoryId: string;
    files: string[];
  };
}
