export type UserRole = 'admin' | 'staff' | 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface School {
  _id:any,
schoolId:any,
name:any,
email:any,
phone:any,
address:any,
status:any,
studentsCount:any,
teachersCount:any,
createdAt:any

}

export interface OfficeStaff {
  id: string;
  name: string;
  email: string;
  phone: string;
  assignedSchool: string;
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  class: string;
  section: string;
  rollNumber: string;
  parentName: string;
  parentPhone: string;
  address: string;
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  classes: string[];
  qualification: string;
  experience: string;
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface Class {
  id: string;
  name: string;
  section: string;
  classTeacher: string;
  studentsCount: number;
  subjects: string[];
}

export interface TimetableEntry {
  id: string;
  day: string;
  time: string;
  subject: string;
  teacher: string;
  class: string;
  room: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  markedBy: string;
}

export interface MarkRecord {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  examType: string;
  marks: number;
  maxMarks: number;
  grade: string;
  remarks?: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  feeType: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Activity {
  id: string;
  type: 'student' | 'teacher' | 'fee' | 'attendance' | 'marks' | 'school' | 'staff';
  message: string;
  timestamp: string;
}
