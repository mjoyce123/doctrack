export interface User {
  id: string;
  username: string;
  fullName: string;
  office: string;
  passwordHash: string;
  createdAt: string;
}

export interface StatusLog {
  id: string;
  requestId: string;
  status: string;
  updatedById: string;
  updatedAt: string;
  updatedBy: User | null;
}

export interface StudentRequestData {
  id: string;
  studentName: string;
  requestType: string;
  current_status: string;
  created_at: string;
  updated_at: string;
  statusLogs: StatusLog[];
}
