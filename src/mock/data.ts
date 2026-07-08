import type { School, OfficeStaff, Student, Teacher, Class, TimetableEntry, AttendanceRecord, MarkRecord, FeeRecord, Activity } from '@/types';

export const mockSchools: School[] = [
  { id: 'SCH001', name: 'Greenwood International School', email: 'contact@greenwood.edu', phone: '+1 234-567-8901', address: '123 Education Lane, New York, NY 10001', status: 'active', studentsCount: 850, teachersCount: 45, createdAt: '2023-01-15' },
  { id: 'SCH002', name: 'Sunrise Academy', email: 'info@sunrise.edu', phone: '+1 234-567-8902', address: '456 Learning Ave, Los Angeles, CA 90001', status: 'active', studentsCount: 620, teachersCount: 32, createdAt: '2023-03-20' },
  { id: 'SCH003', name: 'Valley High School', email: 'admin@valleyhigh.edu', phone: '+1 234-567-8903', address: '789 Knowledge Blvd, Chicago, IL 60601', status: 'active', studentsCount: 1100, teachersCount: 58, createdAt: '2022-08-10' },
  { id: 'SCH004', name: 'Oakwood Elementary', email: 'hello@oakwood.edu', phone: '+1 234-567-8904', address: '321 Wisdom St, Houston, TX 77001', status: 'inactive', studentsCount: 280, teachersCount: 18, createdAt: '2023-06-05' },
  { id: 'SCH005', name: 'Riverside Public School', email: 'contact@riverside.edu', phone: '+1 234-567-8905', address: '654 Scholar Rd, Phoenix, AZ 85001', status: 'active', studentsCount: 720, teachersCount: 38, createdAt: '2022-11-28' },
];

export const mockOfficeStaff: OfficeStaff[] = [
  { id: 'STF001', name: 'Sarah Johnson', email: 'sarah.j@greenwood.edu', phone: '+1 345-678-9012', assignedSchool: 'Greenwood International School', status: 'active', joinedAt: '2023-02-01' },
  { id: 'STF002', name: 'Michael Chen', email: 'michael.c@sunrise.edu', phone: '+1 345-678-9013', assignedSchool: 'Sunrise Academy', status: 'active', joinedAt: '2023-04-15' },
  { id: 'STF003', name: 'Emily Davis', email: 'emily.d@valleyhigh.edu', phone: '+1 345-678-9014', assignedSchool: 'Valley High School', status: 'active', joinedAt: '2022-09-01' },
  { id: 'STF004', name: 'Robert Wilson', email: 'robert.w@oakwood.edu', phone: '+1 345-678-9015', assignedSchool: 'Oakwood Elementary', status: 'inactive', joinedAt: '2023-07-10' },
  { id: 'STF005', name: 'Amanda Brown', email: 'amanda.b@riverside.edu', phone: '+1 345-678-9016', assignedSchool: 'Riverside Public School', status: 'active', joinedAt: '2023-01-20' },
];

export const mockStudents: Student[] = [
  { id: 'STU001', name: 'John Smith', email: 'john.s@student.edu', phone: '+1 456-789-0123', class: '10', section: 'A', rollNumber: '101', parentName: 'David Smith', parentPhone: '+1 456-789-0124', address: '123 Student Lane, New York, NY', status: 'active', joinedAt: '2023-06-01' },
  { id: 'STU002', name: 'Emma Wilson', email: 'emma.w@student.edu', phone: '+1 456-789-0125', class: '10', section: 'A', rollNumber: '102', parentName: 'James Wilson', parentPhone: '+1 456-789-0126', address: '456 Scholar Ave, New York, NY', status: 'active', joinedAt: '2023-06-01' },
  { id: 'STU003', name: 'Liam Johnson', email: 'liam.j@student.edu', phone: '+1 456-789-0127', class: '10', section: 'B', rollNumber: '201', parentName: 'Mark Johnson', parentPhone: '+1 456-789-0128', address: '789 Learning Blvd, New York, NY', status: 'active', joinedAt: '2023-06-01' },
  { id: 'STU004', name: 'Olivia Brown', email: 'olivia.b@student.edu', phone: '+1 456-789-0129', class: '9', section: 'A', rollNumber: '101', parentName: 'Peter Brown', parentPhone: '+1 456-789-0130', address: '321 Knowledge St, New York, NY', status: 'active', joinedAt: '2023-06-01' },
  { id: 'STU005', name: 'Noah Davis', email: 'noah.d@student.edu', phone: '+1 456-789-0131', class: '9', section: 'B', rollNumber: '202', parentName: 'Chris Davis', parentPhone: '+1 456-789-0132', address: '654 Wisdom Rd, New York, NY', status: 'inactive', joinedAt: '2023-06-01' },
  { id: 'STU006', name: 'Sophia Martinez', email: 'sophia.m@student.edu', phone: '+1 456-789-0133', class: '11', section: 'A', rollNumber: '101', parentName: 'Carlos Martinez', parentPhone: '+1 456-789-0134', address: '987 Education Dr, New York, NY', status: 'active', joinedAt: '2022-06-01' },
  { id: 'STU007', name: 'Ethan Taylor', email: 'ethan.t@student.edu', phone: '+1 456-789-0135', class: '11', section: 'B', rollNumber: '201', parentName: 'Andrew Taylor', parentPhone: '+1 456-789-0136', address: '147 Study Lane, New York, NY', status: 'active', joinedAt: '2022-06-01' },
  { id: 'STU008', name: 'Ava Anderson', email: 'ava.a@student.edu', phone: '+1 456-789-0137', class: '12', section: 'A', rollNumber: '101', parentName: 'Steven Anderson', parentPhone: '+1 456-789-0138', address: '258 Book Blvd, New York, NY', status: 'active', joinedAt: '2021-06-01' },
];

export const mockTeachers: Teacher[] = [
  { id: 'TCH001', name: 'Dr. Robert Miller', email: 'robert.m@school.edu', phone: '+1 567-890-1234', subjects: ['Mathematics', 'Physics'], classes: ['10-A', '10-B', '11-A'], qualification: 'Ph.D. Mathematics', experience: '15 years', status: 'active', joinedAt: '2020-06-01' },
  { id: 'TCH002', name: 'Ms. Jennifer Lee', email: 'jennifer.l@school.edu', phone: '+1 567-890-1235', subjects: ['English', 'Literature'], classes: ['9-A', '9-B', '10-A'], qualification: 'M.A. English Literature', experience: '10 years', status: 'active', joinedAt: '2021-07-15' },
  { id: 'TCH003', name: 'Mr. William Garcia', email: 'william.g@school.edu', phone: '+1 567-890-1236', subjects: ['Chemistry', 'Biology'], classes: ['11-A', '11-B', '12-A'], qualification: 'M.Sc. Chemistry', experience: '8 years', status: 'active', joinedAt: '2022-01-10' },
  { id: 'TCH004', name: 'Mrs. Patricia Moore', email: 'patricia.m@school.edu', phone: '+1 567-890-1237', subjects: ['History', 'Geography'], classes: ['9-A', '10-A', '10-B'], qualification: 'M.A. History', experience: '12 years', status: 'active', joinedAt: '2019-08-20' },
  { id: 'TCH005', name: 'Dr. James Thompson', email: 'james.t@school.edu', phone: '+1 567-890-1238', subjects: ['Computer Science'], classes: ['10-A', '11-A', '12-A'], qualification: 'Ph.D. Computer Science', experience: '7 years', status: 'active', joinedAt: '2023-02-01' },
];

export const mockClasses: Class[] = [
  { id: 'CLS001', name: 'Class 9', section: 'A', classTeacher: 'Ms. Jennifer Lee', studentsCount: 35, subjects: ['Mathematics', 'English', 'Science', 'History', 'Geography'] },
  { id: 'CLS002', name: 'Class 9', section: 'B', classTeacher: 'Mrs. Patricia Moore', studentsCount: 32, subjects: ['Mathematics', 'English', 'Science', 'History', 'Geography'] },
  { id: 'CLS003', name: 'Class 10', section: 'A', classTeacher: 'Dr. Robert Miller', studentsCount: 38, subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology'] },
  { id: 'CLS004', name: 'Class 10', section: 'B', classTeacher: 'Mr. William Garcia', studentsCount: 36, subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology'] },
  { id: 'CLS005', name: 'Class 11', section: 'A', classTeacher: 'Dr. James Thompson', studentsCount: 30, subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'] },
  { id: 'CLS006', name: 'Class 11', section: 'B', classTeacher: 'Mr. William Garcia', studentsCount: 28, subjects: ['Biology', 'Chemistry', 'Physics', 'English', 'Mathematics'] },
  { id: 'CLS007', name: 'Class 12', section: 'A', classTeacher: 'Dr. Robert Miller', studentsCount: 25, subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'] },
];

export const mockTimetable: TimetableEntry[] = [
  { id: 'TT001', day: 'Monday', time: '08:00 - 08:45', subject: 'Mathematics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Room 101' },
  { id: 'TT002', day: 'Monday', time: '08:45 - 09:30', subject: 'English', teacher: 'Ms. Jennifer Lee', class: '10-A', room: 'Room 101' },
  { id: 'TT003', day: 'Monday', time: '09:45 - 10:30', subject: 'Physics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Lab 1' },
  { id: 'TT004', day: 'Monday', time: '10:30 - 11:15', subject: 'Chemistry', teacher: 'Mr. William Garcia', class: '10-A', room: 'Lab 2' },
  { id: 'TT005', day: 'Monday', time: '11:30 - 12:15', subject: 'History', teacher: 'Mrs. Patricia Moore', class: '10-A', room: 'Room 101' },
  { id: 'TT006', day: 'Tuesday', time: '08:00 - 08:45', subject: 'English', teacher: 'Ms. Jennifer Lee', class: '10-A', room: 'Room 101' },
  { id: 'TT007', day: 'Tuesday', time: '08:45 - 09:30', subject: 'Mathematics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Room 101' },
  { id: 'TT008', day: 'Tuesday', time: '09:45 - 10:30', subject: 'Biology', teacher: 'Mr. William Garcia', class: '10-A', room: 'Lab 3' },
  { id: 'TT009', day: 'Tuesday', time: '10:30 - 11:15', subject: 'Computer Science', teacher: 'Dr. James Thompson', class: '10-A', room: 'Computer Lab' },
  { id: 'TT010', day: 'Wednesday', time: '08:00 - 08:45', subject: 'Physics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Lab 1' },
  { id: 'TT011', day: 'Wednesday', time: '08:45 - 09:30', subject: 'Chemistry', teacher: 'Mr. William Garcia', class: '10-A', room: 'Lab 2' },
  { id: 'TT012', day: 'Wednesday', time: '09:45 - 10:30', subject: 'English', teacher: 'Ms. Jennifer Lee', class: '10-A', room: 'Room 101' },
  { id: 'TT013', day: 'Thursday', time: '08:00 - 08:45', subject: 'Mathematics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Room 101' },
  { id: 'TT014', day: 'Thursday', time: '08:45 - 09:30', subject: 'Geography', teacher: 'Mrs. Patricia Moore', class: '10-A', room: 'Room 101' },
  { id: 'TT015', day: 'Friday', time: '08:00 - 08:45', subject: 'Computer Science', teacher: 'Dr. James Thompson', class: '10-A', room: 'Computer Lab' },
  { id: 'TT016', day: 'Friday', time: '08:45 - 09:30', subject: 'Physics', teacher: 'Dr. Robert Miller', class: '10-A', room: 'Lab 1' },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: 'ATT001', studentId: 'STU001', studentName: 'John Smith', class: '10-A', date: '2024-01-15', status: 'present', markedBy: 'Dr. Robert Miller' },
  { id: 'ATT002', studentId: 'STU002', studentName: 'Emma Wilson', class: '10-A', date: '2024-01-15', status: 'present', markedBy: 'Dr. Robert Miller' },
  { id: 'ATT003', studentId: 'STU003', studentName: 'Liam Johnson', class: '10-B', date: '2024-01-15', status: 'absent', markedBy: 'Mr. William Garcia' },
  { id: 'ATT004', studentId: 'STU004', studentName: 'Olivia Brown', class: '9-A', date: '2024-01-15', status: 'present', markedBy: 'Ms. Jennifer Lee' },
  { id: 'ATT005', studentId: 'STU005', studentName: 'Noah Davis', class: '9-B', date: '2024-01-15', status: 'late', markedBy: 'Mrs. Patricia Moore' },
  { id: 'ATT006', studentId: 'STU001', studentName: 'John Smith', class: '10-A', date: '2024-01-14', status: 'present', markedBy: 'Dr. Robert Miller' },
  { id: 'ATT007', studentId: 'STU002', studentName: 'Emma Wilson', class: '10-A', date: '2024-01-14', status: 'late', markedBy: 'Dr. Robert Miller' },
  { id: 'ATT008', studentId: 'STU003', studentName: 'Liam Johnson', class: '10-B', date: '2024-01-14', status: 'present', markedBy: 'Mr. William Garcia' },
];

export const mockMarks: MarkRecord[] = [
  { id: 'MRK001', studentId: 'STU001', studentName: 'John Smith', subject: 'Mathematics', examType: 'Mid-Term', marks: 85, maxMarks: 100, grade: 'A', remarks: 'Excellent performance' },
  { id: 'MRK002', studentId: 'STU001', studentName: 'John Smith', subject: 'Physics', examType: 'Mid-Term', marks: 78, maxMarks: 100, grade: 'B+', remarks: 'Good understanding' },
  { id: 'MRK003', studentId: 'STU001', studentName: 'John Smith', subject: 'English', examType: 'Mid-Term', marks: 92, maxMarks: 100, grade: 'A+', remarks: 'Outstanding' },
  { id: 'MRK004', studentId: 'STU002', studentName: 'Emma Wilson', subject: 'Mathematics', examType: 'Mid-Term', marks: 90, maxMarks: 100, grade: 'A+', remarks: 'Excellent' },
  { id: 'MRK005', studentId: 'STU002', studentName: 'Emma Wilson', subject: 'Physics', examType: 'Mid-Term', marks: 88, maxMarks: 100, grade: 'A', remarks: 'Very good' },
  { id: 'MRK006', studentId: 'STU003', studentName: 'Liam Johnson', subject: 'Mathematics', examType: 'Mid-Term', marks: 72, maxMarks: 100, grade: 'B', remarks: 'Needs improvement' },
  { id: 'MRK007', studentId: 'STU004', studentName: 'Olivia Brown', subject: 'English', examType: 'Mid-Term', marks: 95, maxMarks: 100, grade: 'A+', remarks: 'Exceptional' },
  { id: 'MRK008', studentId: 'STU001', studentName: 'John Smith', subject: 'Chemistry', examType: 'Mid-Term', marks: 82, maxMarks: 100, grade: 'A', remarks: 'Good work' },
];

export const mockFees: FeeRecord[] = [
  { id: 'FEE001', studentId: 'STU001', studentName: 'John Smith', class: '10-A', feeType: 'Tuition Fee', amount: 5000, dueDate: '2024-01-15', paidDate: '2024-01-10', status: 'paid' },
  { id: 'FEE002', studentId: 'STU001', studentName: 'John Smith', class: '10-A', feeType: 'Lab Fee', amount: 500, dueDate: '2024-01-15', paidDate: '2024-01-10', status: 'paid' },
  { id: 'FEE003', studentId: 'STU002', studentName: 'Emma Wilson', class: '10-A', feeType: 'Tuition Fee', amount: 5000, dueDate: '2024-01-15', status: 'pending' },
  { id: 'FEE004', studentId: 'STU003', studentName: 'Liam Johnson', class: '10-B', feeType: 'Tuition Fee', amount: 5000, dueDate: '2024-01-01', status: 'overdue' },
  { id: 'FEE005', studentId: 'STU004', studentName: 'Olivia Brown', class: '9-A', feeType: 'Tuition Fee', amount: 4500, dueDate: '2024-01-15', paidDate: '2024-01-12', status: 'paid' },
  { id: 'FEE006', studentId: 'STU005', studentName: 'Noah Davis', class: '9-B', feeType: 'Tuition Fee', amount: 4500, dueDate: '2024-01-15', status: 'pending' },
  { id: 'FEE007', studentId: 'STU006', studentName: 'Sophia Martinez', class: '11-A', feeType: 'Tuition Fee', amount: 5500, dueDate: '2024-01-15', paidDate: '2024-01-08', status: 'paid' },
];

export const mockActivities: Activity[] = [
  { id: 'ACT001', type: 'student', message: 'New student John Smith enrolled in Class 10-A', timestamp: '2024-01-15 09:30' },
  { id: 'ACT002', type: 'fee', message: 'Fee payment received from Emma Wilson - $5,000', timestamp: '2024-01-15 10:15' },
  { id: 'ACT003', type: 'attendance', message: 'Attendance marked for Class 10-A by Dr. Robert Miller', timestamp: '2024-01-15 08:45' },
  { id: 'ACT004', type: 'marks', message: 'Mid-term marks uploaded for Mathematics', timestamp: '2024-01-14 16:30' },
  { id: 'ACT005', type: 'teacher', message: 'New teacher Dr. James Thompson joined', timestamp: '2024-01-14 11:00' },
  { id: 'ACT006', type: 'school', message: 'Greenwood International School updated contact info', timestamp: '2024-01-13 14:20' },
  { id: 'ACT007', type: 'staff', message: 'Sarah Johnson assigned to Greenwood International School', timestamp: '2024-01-12 09:00' },
];

export const mockCurrentUser = {
  id: 'USR001',
  name: 'John Doe',
  email: 'john.doe@school.edu',
  role: 'admin' as const,
  avatar: undefined,
};

export const mockTeacherProfile = {
  ...mockTeachers[0],
  todaysClasses: [
    { time: '08:00 - 08:45', class: '10-A', subject: 'Mathematics', room: 'Room 101' },
    { time: '09:45 - 10:30', class: '10-A', subject: 'Physics', room: 'Lab 1' },
    { time: '11:30 - 12:15', class: '11-A', subject: 'Mathematics', room: 'Room 203' },
  ],
};

export const mockStudentProfile = {
  ...mockStudents[0],
  attendancePercentage: 92,
  averageMarks: 85,
  totalFees: 5500,
  paidFees: 5500,
  pendingFees: 0,
};
