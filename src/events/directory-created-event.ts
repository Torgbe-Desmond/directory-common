import { Subjects } from "./subjects";

export interface DirectoryCreatedEvent {
  subject: Subjects.DirectoryCreated;
  data: {
    userId: string;
  };
}
