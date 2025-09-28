export interface RequestItemFormData  {
  request_type: string,
  student_name: string,
  trackingId: string | null,
  email: string | null,
  user_id: string,
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  office: string;
  passwordHash: string;
  createdAt: string; // ISO date string
}

export interface LatestLog {
  id: string;
  requestId: string;
  status: string;
  updatedById: string;
  updatedAt: string; // ISO date string
  updatedBy: User;
}

export interface StudentRequest {
  id: string;
  studentName: string;
  requestType: string;
  trackingId: string;
  createdAt: string; // ISO date string
  latestLog: LatestLog | null; // null if no logs yet
}


// ----All Request-----

export interface AllRequest {
  id: string;
  trackingId: string;
  studentName: string;
  requestType: string;
  email: string;
  createdAt:  string;
  latestLog: LatestLog;
}

// ---------------

export interface UpdateRequest {
  trackingId: string;
  status: string;
  updatedById: string;
}



// ----------------------------
export interface User {
  id: string;
  username: string;
  fullName: string;
  firstName: string;
  lastName: string;
  office: string;
  role: string;
  createdAt: string;
}


export interface NewUser {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  office: string;
  password: string;
}