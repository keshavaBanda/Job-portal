export type UserRole = 'ADMIN' | 'RECRUITER' | 'JOB_SEEKER';
export type UserStatus = 'ACTIVE' | 'INACTIVE';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  clientId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export type UsersResponse = ApiResponse<User>;