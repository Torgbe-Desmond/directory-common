import { Subjects } from "./subjects";
export interface UserCreatedEvent {
    subject: Subjects.UserCreated;
    data: {
        userId: string;
        email: string;
        rootDirectoryId: string;
    };
}
