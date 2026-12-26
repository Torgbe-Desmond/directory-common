import { Subjects } from "./subjects";

interface MoveFileProps {
  fileIds: string[];
  directoryId: string;
}

export interface MoveFileEvent {
  subject: Subjects.FileMoved;
  data: MoveFileProps;
}
