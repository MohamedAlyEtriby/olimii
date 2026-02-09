export interface UploadedFile {
  file: File;
  name: string;
  size: number;
  status?: "pending" | "uploading" | "uploaded" | "error";
  progress?: number;
  key?: string;
  attachmentId?: string;
  error?: string;
}
export interface AgentFormData {
  name: string;
  description: string;
  callType: string;
  language: string;
  voice: string;
  prompt: string;
  model: string;
  latency: number[];
  speed: number[];
  callScript: string;
  serviceDescription: string;
  attachments: UploadedFile[];
  tools: {
    allowHangUp: boolean;
    allowCallback: boolean;
    liveTransfer: boolean;
  };
}
export interface TestCall {
  firstName: string;
  lastName: string;
  gender: string;
  phoneNumber: number;
}
