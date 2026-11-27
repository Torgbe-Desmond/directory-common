import { Subjects } from "./subjects";

export interface FileDeletedSuccessEvent {
  subject: Subjects.FileDeletedSucess;
  data: {
    directoryId: string;
    files: string[];
  };
}
