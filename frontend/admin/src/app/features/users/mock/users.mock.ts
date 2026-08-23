import { UsersResponse } from "../../../models/user.model";

export const MOCK_USERS: UsersResponse = {
  data: [
    {
      id: 101,
      firstName: 'Rahul',
      lastName: 'Sharma',
      email: 'rahul.sharma@example.com',
      role: 'RECRUITER',
      status: 'ACTIVE',
      clientId: 501,
      createdAt: '2026-08-10T10:30:00Z',
      updatedAt: '2026-08-15T08:20:00Z'
    },
    {
      id: 102,
      firstName: 'Priya',
      lastName: 'Reddy',
      email: 'priya.reddy@example.com',
      role: 'JOB_SEEKER',
      status: 'ACTIVE',
      clientId: null,
      createdAt: '2026-08-11T09:15:00Z',
      updatedAt: '2026-08-11T09:15:00Z'
    },
    {
      id: 103,
      firstName: 'Arjun',
      lastName: 'Kumar',
      email: 'arjun.kumar@example.com',
      role: 'RECRUITER',
      status: 'INACTIVE',
      clientId: 502,
      createdAt: '2026-08-05T11:45:00Z',
      updatedAt: '2026-08-18T14:10:00Z'
    },
    {
      id: 104,
      firstName: 'Sneha',
      lastName: 'Patel',
      email: 'sneha.patel@example.com',
      role: 'ADMIN',
      status: 'ACTIVE',
      clientId: null,
      createdAt: '2026-07-20T07:30:00Z',
      updatedAt: '2026-08-19T16:00:00Z'
    }
  ],
  total: 4,
  page: 1,
  limit: 10
};