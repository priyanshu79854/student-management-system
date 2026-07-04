/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  course: string;
  email: string;
  phone: string;
  attendance: number; // percentage (0-100)
  marks: number;      // average score (0-100)
  profileImage: string; // URL of the profile image
}

export interface DashboardStats {
  totalStudents: number;
  averageAttendance: number;
  averageMarks: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
