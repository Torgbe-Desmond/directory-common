import { Subjects } from "./subjects";

export interface DeleteCloudinaryFileEvent {
  subject: Subjects.DeleteCloudinaryFile;
  data: {
    publicId: string;
    resourceType: "image" | "video" | "raw" | "auto";
  }[];
}
