// // // // // // import { useEffect, useState } from "react";
// // // // // // import axios from "axios";

// // // // // // import { StatCard } from '@/components/StatCard';
// // // // // // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// // // // // // import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// // // // // // import { Calendar, CheckCircle, FileText, CreditCard } from 'lucide-react';

// // // // // // import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
// // // // // // import api from "@/api/api";

// // // // // // export default function StudentDashboard() {

// // // // // //   const studentId = localStorage.getItem("studentId");

// // // // // //   const [student, setStudent] = useState<any>(null);
// // // // // //   const [marks, setMarks] = useState<any[]>([]);
// // // // // //   const [timetable, setTimetable] = useState<any[]>([]);
// // // // // //   const [attendance, setAttendance] = useState({ totalPresent: 0, totalAbsent: 0,totalDays:0,attendancePercentage:0,totalNotMarked:0 });
// // // // // //   const [fees, setFees] = useState<any[]>([]);

// // // // // //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// // // // // //   // -----------------------------
// // // // // //   // Load Data
// // // // // //   // -----------------------------
// // // // // //   useEffect(() => {
// // // // // //     if (!studentId) return;

// // // // // //     loadProfile();
// // // // // //     loadMarks();
// // // // // //     loadFees();

// // // // // //   }, [studentId]);

// // // // // //   async function loadProfile() {
// // // // // //     const res = await api.get(`/students/byStudentId/${studentId}`);
// // // // // //     setStudent(res.data);

// // // // // //     loadTimetable(res.data.classId);
// // // // // //     loadAttendance(res.data._id);
// // // // // //   }

// // // // // //   async function loadMarks() {
// // // // // //     const res = await api.get(`/marks/byStudent/${studentId}`);
// // // // // //     setMarks(res.data || []);
// // // // // //   }

// // // // // //   async function loadTimetable(classId: string) {
// // // // // //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// // // // // //     setTimetable(res.data || []);
// // // // // //   }

// // // // // //   async function loadAttendance(studentId: string) {
// // // // // //     const res = await api.get(`/attendance/summary/${studentId}`);
// // // // // //     setAttendance(res.data || { present: 0, absent: 0 });
// // // // // //   }

// // // // // //   async function loadFees() {
// // // // // //     const res = await api.get(`/fees/byStudent/${studentId}`);
// // // // // //     setFees(res.data || []);
// // // // // //   }

// // // // // //   // -----------------------------
// // // // // //   // Derived Values
// // // // // //   // -----------------------------
// // // // // //   const avgMarks = marks.length
// // // // // //     ? Math.round(
// // // // // //         marks.reduce((s, m) => s + (m.marks / m.maxMarks * 100), 0) / marks.length
// // // // // //       )
// // // // // //     : 0;

// // // // // //   const todaysClasses = timetable.filter(t => t.day === today);

// // // // // //   const paidFees = fees.filter(f => f.status === "paid").length;
// // // // // //   const pendingFees = fees.filter(f => f.status !== "paid").length;

// // // // // //   const attendanceChart = [
// // // // // //     { name: "Present", value: attendance.totalPresent, color: "hsl(142,71%,45%)" },
// // // // // //     { name: "Absent", value: attendance.totalAbsent , color: "hsl(0,84%,60%)" },
// // // // // //     { name: "Not Marked", value: attendance.totalNotMarked , color: "hsla(24, 65%, 53%, 1.00)"}
// // // // // //   ];

// // // // // //   return (
// // // // // //     <div className="space-y-8">

// // // // // //       {/* HEADER */}
// // // // // //       {student && (
// // // // // //         <div className="flex items-center gap-4">
// // // // // //           <Avatar className="h-16 w-16">
// // // // // //             <AvatarFallback className="bg-student text-xl">
// // // // // //               {student.name?.slice(0,2).toUpperCase()}
// // // // // //             </AvatarFallback>
// // // // // //           </Avatar>

// // // // // //           <div>
// // // // // //             <h1 className="text-3xl font-bold font-heading">{student.name}</h1>
// // // // // //             <p className="text-muted-foreground">
// // // // // //               Roll No: {student.rollNumber}
// // // // // //             </p>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {/* STATS */}
// // // // // //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
// // // // // //         <StatCard title="Attendance" value={attendance.attendancePercentage} icon={CheckCircle} variant="student" />
// // // // // //         <StatCard title="Average Marks" value={`${avgMarks}%`} icon={FileText} variant="student" />
// // // // // //         <StatCard title="Classes Today" value={todaysClasses.length} icon={Calendar} variant="student" />
// // // // // //         <StatCard title="Fee Status" value={pendingFees === 0 ? "Paid" : "Pending"} icon={CreditCard} variant="student" />
// // // // // //       </div>

// // // // // //       <div className="grid gap-6 lg:grid-cols-3">

// // // // // //         {/* Attendance */}
// // // // // //         <Card>
// // // // // //           <CardHeader><CardTitle>Attendance Overview</CardTitle></CardHeader>
// // // // // //           <CardContent>
// // // // // //             <div className="h-48">
// // // // // //               <ResponsiveContainer width="100%" height="100%">
// // // // // //                 <PieChart>
// // // // // //                   <Pie data={attendanceChart} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" nameKey="name" blendStroke={true}>
// // // // // //                     {attendanceChart.map((e,i)=>(<Cell key={i} fill={e.color}/>))}
// // // // // //                   </Pie>
// // // // // //                 </PieChart>
// // // // // //               </ResponsiveContainer>
// // // // // //             </div>
// // // // // //           </CardContent>
// // // // // //         </Card>

// // // // // //         {/* Timetable */}
// // // // // //         <Card>
// // // // // //           <CardHeader><CardTitle>Today's Timetable</CardTitle></CardHeader>
// // // // // //           <CardContent>
// // // // // //             <div className="space-y-2">
// // // // // //               {todaysClasses.map(c => (
// // // // // //                 <div key={c._id} className="flex justify-between p-2 rounded bg-student-muted text-sm">
// // // // // //                   <span className="font-medium">{c.subject}</span>
// // // // // //                   <span className="text-muted-foreground">{c.time}</span>
// // // // // //                 </div>
// // // // // //               ))}
// // // // // //             </div>
// // // // // //           </CardContent>
// // // // // //         </Card>

// // // // // //         {/* Marks */}
// // // // // //         <Card>
// // // // // //           <CardHeader><CardTitle>Recent Marks</CardTitle></CardHeader>
// // // // // //           <CardContent>
// // // // // //             <div className="space-y-2">
// // // // // //               {marks.slice(0,4).map(m=>(
// // // // // //                 <div key={m._id} className="flex justify-between p-2 rounded bg-muted/50 text-sm">
// // // // // //                   <span>{m.subject}</span>
// // // // // //                   <span className="font-bold text-student">{m.grade}</span>
// // // // // //                 </div>
// // // // // //               ))}
// // // // // //             </div>
// // // // // //           </CardContent>
// // // // // //         </Card>

// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // import { useEffect, useState } from "react";
// // // // // import api from "@/api/api";

// // // // // import { StatCard } from "@/components/StatCard";
// // // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // // import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// // // // // import {
// // // // //   Calendar,
// // // // //   CheckCircle,
// // // // //   FileText,
// // // // //   CreditCard,
// // // // //   User,
// // // // // } from "lucide-react";

// // // // // import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// // // // // export default function StudentDashboard() {
// // // // //   const studentId = localStorage.getItem("studentId");

// // // // //   const [student, setStudent] = useState<any>(null);
// // // // //   const [studentClass, setStudentClass] = useState<any>(null);
// // // // //   const [teacher, setTeacher] = useState<any>(null);

// // // // //   const [marks, setMarks] = useState<any[]>([]);
// // // // //   const [timetable, setTimetable] = useState<any[]>([]);
// // // // //   const [attendance, setAttendance] = useState({
// // // // //     totalPresent: 0,
// // // // //     totalAbsent: 0,
// // // // //     totalDays: 0,
// // // // //     attendancePercentage: 0,
// // // // //     totalNotMarked: 0,
// // // // //   });

// // // // //   const [fees, setFees] = useState<any[]>([]);

// // // // //   const [todayMood, setTodayMood] = useState<any>(null);
// // // // //   const [overallMood, setOverallMood] = useState<any>(null);

// // // // //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// // // // //   useEffect(() => {
// // // // //     if (!studentId) return;

// // // // //     loadProfile();
// // // // //     loadMarks();
// // // // //     loadFees();
// // // // //     loadTodayMood();
// // // // //     loadOverallMood();
// // // // //   }, [studentId]);

// // // // //   async function loadProfile() {
// // // // //     const res = await api.get(`/students/byStudentId/${studentId}`);
// // // // //     setStudent(res.data);

// // // // //     loadTimetable(res.data.classId);
// // // // //     loadAttendance(res.data._id);
// // // // //     loadClass(res.data.classId);
// // // // //   }

// // // // //   async function loadClass(classId: string) {
// // // // //     const res = await api.get(`/classes/${classId}`);
// // // // //     setStudentClass(res.data);

// // // // //     if (res.data?.teacherId) {
// // // // //       loadTeacher(res.data.teacherId);
// // // // //     }
// // // // //   }

// // // // //   async function loadTeacher(teacherId: string) {
// // // // //     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
// // // // //     setTeacher(res.data);
// // // // //   }

// // // // //   async function loadMarks() {
// // // // //     const res = await api.get(`/marks/byStudent/${studentId}`);
// // // // //     setMarks(res.data || []);
// // // // //   }

// // // // //   async function loadTimetable(classId: string) {
// // // // //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// // // // //     setTimetable(res.data || []);
// // // // //   }

// // // // //   async function loadAttendance(studentId: string) {
// // // // //     const res = await api.get(`/attendance/summary/${studentId}`);
// // // // //     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
// // // // //   }

// // // // //   async function loadFees() {
// // // // //     const res = await api.get(`/fees/byStudent/${studentId}`);
// // // // //     setFees(res.data || []);
// // // // //   }

// // // // //   async function loadTodayMood() {
// // // // //     const res = await api.get(`/feedback/feedback/student/${studentId}/today`);
// // // // //     setTodayMood(res.data);
// // // // //   }

// // // // //   async function loadOverallMood() {
// // // // //     const res = await api.get(`/feedback/feedback/student/${studentId}/overall`);
// // // // //     setOverallMood(res.data);
// // // // //   }

// // // // //   const avgMarks = marks.length
// // // // //     ? Math.round(
// // // // //         marks.reduce(
// // // // //           (s, m) => s + (m.marks / m.maxMarks) * 100,
// // // // //           0
// // // // //         ) / marks.length
// // // // //       )
// // // // //     : 0;

// // // // //   const todaysClasses = timetable.filter((t) => t.day === today);

// // // // //   const pendingFees = fees.filter((f) => f.status !== "paid").length;

// // // // //   const attendanceChart = [
// // // // //     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
// // // // //     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
// // // // //     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
// // // // //   ];

// // // // //   const todayMoodChart =
// // // // //     todayMood?.total > 0
// // // // //       ? [
// // // // //           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
// // // // //           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
// // // // //         ]
// // // // //       : [];

// // // // //   const overallMoodChart =
// // // // //     overallMood?.total > 0
// // // // //       ? [
// // // // //           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
// // // // //           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
// // // // //         ]
// // // // //       : [];

// // // // //   return (
// // // // //     <div className="space-y-8">
// // // // //       {/* HEADER */}
// // // // //       {student && (
// // // // //         <div className="flex items-center gap-4">
// // // // //           <Avatar className="h-16 w-16">
// // // // //             <AvatarFallback className="bg-student text-xl">
// // // // //               {student.name?.slice(0, 2).toUpperCase()}
// // // // //             </AvatarFallback>
// // // // //           </Avatar>

// // // // //           <div>
// // // // //             <h1 className="text-3xl font-bold">{student.name}</h1>
// // // // //             <p className="text-muted-foreground">
// // // // //               Roll No: {student.rollNumber}
// // // // //             </p>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}

// // // // //       {/* STATS */}
// // // // //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
// // // // //         <StatCard
// // // // //           title="Attendance"
// // // // //           value={`${attendance.attendancePercentage}%`}
// // // // //           icon={CheckCircle}
// // // // //           variant="student"
// // // // //         />

// // // // //         <StatCard
// // // // //           title="Average Marks"
// // // // //           value={`${avgMarks}%`}
// // // // //           icon={FileText}
// // // // //           variant="student"
// // // // //         />

// // // // //         <StatCard
// // // // //           title="Classes Today"
// // // // //           value={todaysClasses.length}
// // // // //           icon={Calendar}
// // // // //           variant="student"
// // // // //         />

// // // // //         <StatCard
// // // // //           title="Fee Status"
// // // // //           value={pendingFees === 0 ? "Paid" : "Pending"}
// // // // //           icon={CreditCard}
// // // // //           variant="student"
// // // // //         />
// // // // //       </div>

// // // // //       {/* CLASS + TEACHER */}
// // // // //       {studentClass && (
// // // // //         <Card>
// // // // //           <CardHeader>
// // // // //             <CardTitle>Class Details</CardTitle>
// // // // //           </CardHeader>

// // // // //           <CardContent className="space-y-2 text-sm">
// // // // //             <p>
// // // // //               <b>Class:</b> {studentClass.className} - {studentClass.section}
// // // // //             </p>
// // // // //             <p>
// // // // //               <b>Year:</b> {studentClass.year}
// // // // //             </p>

// // // // //             {teacher && (
// // // // //               <div className="mt-3 p-3 rounded bg-muted/40">
// // // // //                 <div className="flex items-center gap-2">
// // // // //                   <User size={18} />
// // // // //                   <p className="font-medium">Class Teacher</p>
// // // // //                 </div>

// // // // //                 <p className="mt-1">
// // // // //                   <b>Name:</b> {teacher.name}
// // // // //                 </p>
// // // // //                 <p>
// // // // //                   <b>Email:</b> {teacher.email}
// // // // //                 </p>
// // // // //                 <p>
// // // // //                   <b>Phone:</b> {teacher.phone}
// // // // //                 </p>
// // // // //               </div>
// // // // //             )}
// // // // //           </CardContent>
// // // // //         </Card>
// // // // //       )}

// // // // //       {/* GRID */}
// // // // //       <div className="grid gap-6 lg:grid-cols-3">
// // // // //         {/* Attendance */}
// // // // //         <Card>
// // // // //           <CardHeader>
// // // // //             <CardTitle>Attendance Overview</CardTitle>
// // // // //           </CardHeader>
// // // // //           <CardContent>
// // // // //             <div className="h-48">
// // // // //               <ResponsiveContainer width="100%" height="100%">
// // // // //                 <PieChart>
// // // // //                   <Pie
// // // // //                     data={attendanceChart}
// // // // //                     innerRadius={50}
// // // // //                     outerRadius={80}
// // // // //                     dataKey="value"
// // // // //                   >
// // // // //                     {attendanceChart.map((e, i) => (
// // // // //                       <Cell key={i} fill={e.color} />
// // // // //                     ))}
// // // // //                   </Pie>
// // // // //                 </PieChart>
// // // // //               </ResponsiveContainer>
// // // // //             </div>
// // // // //           </CardContent>
// // // // //         </Card>

// // // // //         {/* TODAY MOOD */}
// // // // //         <Card>
// // // // //           <CardHeader>
// // // // //             <CardTitle>Today's Mood</CardTitle>
// // // // //           </CardHeader>
// // // // //           <CardContent>
// // // // //             <div className="h-48">
// // // // //               <ResponsiveContainer width="100%" height="100%">
// // // // //                 <PieChart>
// // // // //                   <Pie
// // // // //                     data={todayMoodChart}
// // // // //                     innerRadius={50}
// // // // //                     outerRadius={80}
// // // // //                     dataKey="value"
// // // // //                   >
// // // // //                     {todayMoodChart.map((e, i) => (
// // // // //                       <Cell key={i} fill={e.color} />
// // // // //                     ))}
// // // // //                   </Pie>
// // // // //                 </PieChart>
// // // // //               </ResponsiveContainer>
// // // // //             </div>
// // // // //           </CardContent>
// // // // //         </Card>

// // // // //         {/* OVERALL MOOD */}
// // // // //         <Card>
// // // // //           <CardHeader>
// // // // //             <CardTitle>Overall Mood</CardTitle>
// // // // //           </CardHeader>
// // // // //           <CardContent>
// // // // //             <div className="h-48">
// // // // //               <ResponsiveContainer width="100%" height="100%">
// // // // //                 <PieChart>
// // // // //                   <Pie
// // // // //                     data={overallMoodChart}
// // // // //                     innerRadius={50}
// // // // //                     outerRadius={80}
// // // // //                     dataKey="value"
// // // // //                   >
// // // // //                     {overallMoodChart.map((e, i) => (
// // // // //                       <Cell key={i} fill={e.color} />
// // // // //                     ))}
// // // // //                   </Pie>
// // // // //                 </PieChart>
// // // // //               </ResponsiveContainer>
// // // // //             </div>
// // // // //           </CardContent>
// // // // //         </Card>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import { useEffect, useState } from "react";
// // // // import api from "@/api/api";

// // // // import { StatCard } from "@/components/StatCard";
// // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// // // // import {
// // // //   Calendar,
// // // //   CheckCircle,
// // // //   FileText,
// // // //   CreditCard,
// // // //   User,
// // // // } from "lucide-react";

// // // // import {
// // // //   PieChart,
// // // //   Pie,
// // // //   Cell,
// // // //   ResponsiveContainer,
// // // //   Tooltip,
// // // // } from "recharts";

// // // // // ---------------- LABEL FUNCTION ----------------
// // // // const renderLabel = (props: any) => {
// // // //   const { cx, cy, midAngle, innerRadius, outerRadius, percent, name } = props;
// // // //   const RADIAN = Math.PI / 180;
// // // //   const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
// // // //   const x = cx + radius * Math.cos(-midAngle * RADIAN);
// // // //   const y = cy + radius * Math.sin(-midAngle * RADIAN);

// // // //   return (
// // // //     <text
// // // //       x={x}
// // // //       y={y}
// // // //       fill="#000000ff"
// // // //       textAnchor="middle"
// // // //       dominantBaseline="central"
// // // //       fontSize={12}
// // // //       fontWeight={600}
// // // //     >
// // // //       {`${name} ${Math.round(percent * 100)}%`}
// // // //     </text>
// // // //   );
// // // // };

// // // // export default function StudentDashboard() {
// // // //   const studentId = localStorage.getItem("studentId");

// // // //   const [student, setStudent] = useState<any>(null);
// // // //   const [studentClass, setStudentClass] = useState<any>(null);
// // // //   const [teacher, setTeacher] = useState<any>(null);

// // // //   const [marks, setMarks] = useState<any[]>([]);
// // // //   const [timetable, setTimetable] = useState<any[]>([]);
// // // //   const [attendance, setAttendance] = useState({
// // // //     totalPresent: 0,
// // // //     totalAbsent: 0,
// // // //     totalDays: 0,
// // // //     attendancePercentage: 0,
// // // //     totalNotMarked: 0,
// // // //   });

// // // //   const [fees, setFees] = useState<any[]>([]);

// // // //   const [todayMood, setTodayMood] = useState<any>(null);
// // // //   const [overallMood, setOverallMood] = useState<any>(null);

// // // //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// // // //   useEffect(() => {
// // // //     if (!studentId) return;

// // // //     loadProfile();
// // // //     loadMarks();
// // // //     loadFees();
// // // //     loadTodayMood();
// // // //     loadOverallMood();
// // // //   }, [studentId]);

// // // //   async function loadProfile() {
// // // //     const res = await api.get(`/students/byStudentId/${studentId}`);
// // // //     setStudent(res.data);

// // // //     loadTimetable();
// // // //     loadAttendance(res.data._id);
// // // //     loadClass(res.data.classId);
// // // //   }

// // // //   async function loadClass(classId: string) {
// // // //     const res = await api.get(`/classes/${classId}`);
// // // //     setStudentClass(res.data);

// // // //     if (res.data?.teacherId) {
// // // //       loadTeacher(res.data.teacherId);
// // // //     }
// // // //   }

// // // //   async function loadTeacher(teacherId: string) {
// // // //     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
// // // //     setTeacher(res.data);
// // // //   }

// // // //   async function loadMarks() {
// // // //     const res = await api.get(`/marks/byStudent/${studentId}`);
// // // //     setMarks(res.data || []);
// // // //   }

// // // //   async function loadTimetable() {
// // // //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// // // //     setTimetable(res.data || []);
// // // //   }

// // // //   async function loadAttendance(studentId: string) {
// // // //     const res = await api.get(`/attendance/summary/${studentId}`);
// // // //     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
// // // //   }

// // // //   async function loadFees() {
// // // //     const res = await api.get(`/fees/byStudent/${studentId}`);
// // // //     setFees(res.data || []);
// // // //   }

// // // //   async function loadTodayMood() {
// // // //     const res = await api.get(`/feedback/feedback/student/${studentId}/today`);
// // // //     setTodayMood(res.data);
// // // //   }

// // // //   async function loadOverallMood() {
// // // //     const res = await api.get(`/feedback/feedback/student/${studentId}/overall`);
// // // //     setOverallMood(res.data);
// // // //   }

// // // //   const avgMarks = marks.length
// // // //     ? Math.round(
// // // //         marks.reduce(
// // // //           (s, m) => s + (m.marks / m.maxMarks) * 100,
// // // //           0
// // // //         ) / marks.length
// // // //       )
// // // //     : 0;

// // // //   const todaysClasses = timetable.filter((t) => t.day === today);

// // // //   const pendingFees = fees.filter((f) => f.status !== "paid").length;

// // // //   const attendanceChart = [
// // // //     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
// // // //     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
// // // //     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
// // // //   ];

// // // //   const todayMoodChart =
// // // //     todayMood?.total > 0
// // // //       ? [
// // // //           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
// // // //           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
// // // //         ]
// // // //       : [];

// // // //   const overallMoodChart =
// // // //     overallMood?.total > 0
// // // //       ? [
// // // //           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
// // // //           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
// // // //         ]
// // // //       : [];

// // // //   return (
// // // //     <div className="space-y-8">
// // // //       {/* HEADER */}
// // // //       {student && (
// // // //         <div className="flex items-center gap-4">
// // // //           <Avatar className="h-16 w-16">
// // // //             <AvatarFallback className="bg-student text-xl">
// // // //               {student.name?.slice(0, 2).toUpperCase()}
// // // //             </AvatarFallback>
// // // //           </Avatar>

// // // //           <div>
// // // //             <h1 className="text-3xl font-bold">{student.name}</h1>
// // // //             <p className="text-muted-foreground">
// // // //               Roll No: {student.rollNumber}
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* STATS */}
// // // //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
// // // //         <StatCard
// // // //           title="Attendance"
// // // //           value={`${attendance.attendancePercentage}%`}
// // // //           icon={CheckCircle}
// // // //           variant="student"
// // // //         />

// // // //         <StatCard
// // // //           title="Average Marks"
// // // //           value={`${avgMarks}%`}
// // // //           icon={FileText}
// // // //           variant="student"
// // // //         />

// // // //         <StatCard
// // // //           title="Classes Today"
// // // //           value={todaysClasses.length}
// // // //           icon={Calendar}
// // // //           variant="student"
// // // //         />

// // // //         <StatCard
// // // //           title="Fee Status"
// // // //           value={pendingFees === 0 ? "Paid" : "Pending"}
// // // //           icon={CreditCard}
// // // //           variant="student"
// // // //         />
// // // //       </div>

// // // //       {/* CLASS + TEACHER */}
// // // //       {studentClass && (
// // // //         <Card>
// // // //           <CardHeader>
// // // //             <CardTitle>Class Details</CardTitle>
// // // //           </CardHeader>

// // // //           <CardContent className="space-y-2 text-sm">
// // // //             <p>
// // // //               <b>Class:</b> {studentClass.className} - {studentClass.section}
// // // //             </p>
// // // //             <p>
// // // //               <b>Year:</b> {studentClass.year}
// // // //             </p>

// // // //             {teacher && (
// // // //               <div className="mt-3 p-3 rounded bg-muted/40">
// // // //                 <div className="flex items-center gap-2">
// // // //                   <User size={18} />
// // // //                   <p className="font-medium">Class Teacher</p>
// // // //                 </div>

// // // //                 <p className="mt-1">
// // // //                   <b>Name:</b> {teacher.name}
// // // //                 </p>
// // // //                 <p>
// // // //                   <b>Email:</b> {teacher.email}
// // // //                 </p>
// // // //                 <p>
// // // //                   <b>Phone:</b> {teacher.phone}
// // // //                 </p>
// // // //               </div>
// // // //             )}
// // // //           </CardContent>
// // // //         </Card>
// // // //       )}

// // // //       {/* GRID */}
// // // //       <div className="grid gap-6 lg:grid-cols-3">
// // // //         {/* Attendance */}
// // // //         <Card>
// // // //           <CardHeader>
// // // //             <CardTitle>Attendance Overview</CardTitle>
// // // //           </CardHeader>
// // // //           <CardContent>
// // // //             <div className="h-48">
// // // //               <ResponsiveContainer width="100%" height="100%">
// // // //                 <PieChart>
// // // //                   <Tooltip />
// // // //                   <Pie
// // // //                     data={attendanceChart}
// // // //                     innerRadius={50}
// // // //                     outerRadius={80}
// // // //                     dataKey="value"
// // // //                     label={renderLabel}
// // // //                   >
// // // //                     {attendanceChart.map((e, i) => (
// // // //                       <Cell key={i} fill={e.color} />
// // // //                     ))}
// // // //                   </Pie>
// // // //                 </PieChart>
// // // //               </ResponsiveContainer>
// // // //             </div>
// // // //           </CardContent>
// // // //         </Card>

// // // //         {/* TODAY MOOD */}
// // // //         <Card>
// // // //           <CardHeader>
// // // //             <CardTitle>Today's Mood</CardTitle>
// // // //           </CardHeader>
// // // //           <CardContent>
// // // //             <div className="h-48">
// // // //               <ResponsiveContainer width="100%" height="100%">
// // // //                 <PieChart>
// // // //                   <Tooltip />
// // // //                   <Pie
// // // //                     data={todayMoodChart}
// // // //                     innerRadius={50}
// // // //                     outerRadius={80}
// // // //                     dataKey="value"
// // // //                     label={renderLabel}
// // // //                   >
// // // //                     {todayMoodChart.map((e, i) => (
// // // //                       <Cell key={i} fill={e.color} />
// // // //                     ))}
// // // //                   </Pie>
// // // //                 </PieChart>
// // // //               </ResponsiveContainer>
// // // //             </div>
// // // //           </CardContent>
// // // //         </Card>

// // // //         {/* OVERALL MOOD */}
// // // //         <Card>
// // // //           <CardHeader>
// // // //             <CardTitle>Overall Mood</CardTitle>
// // // //           </CardHeader>
// // // //           <CardContent>
// // // //             <div className="h-48">
// // // //               <ResponsiveContainer width="100%" height="100%">
// // // //                 <PieChart>
// // // //                   <Tooltip />
// // // //                   <Pie
// // // //                     data={overallMoodChart}
// // // //                     innerRadius={50}
// // // //                     outerRadius={80}
// // // //                     dataKey="value"
// // // //                     label={renderLabel}
// // // //                   >
// // // //                     {overallMoodChart.map((e, i) => (
// // // //                       <Cell key={i} fill={e.color} />
// // // //                     ))}
// // // //                   </Pie>
// // // //                 </PieChart>
// // // //               </ResponsiveContainer>
// // // //             </div>
// // // //           </CardContent>
// // // //         </Card>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import { useEffect, useState } from "react";
// // // import api from "@/api/api";

// // // import { StatCard } from "@/components/StatCard";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// // // import {
// // //   Calendar,
// // //   CheckCircle,
// // //   FileText,
// // //   CreditCard,
// // //   User,
// // // } from "lucide-react";

// // // import {
// // //   PieChart,
// // //   Pie,
// // //   Cell,
// // //   ResponsiveContainer,
// // //   Tooltip,
// // // } from "recharts";

// // // // ---------- LABEL TEXT WITH % & BLACK COLOR ----------
// // // const renderLabel = (props: any) => {
// // //   const { cx, cy, midAngle, innerRadius, outerRadius, percent, name } = props;
// // //   const RADIAN = Math.PI / 180;
// // //   const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
// // //   const x = cx + radius * Math.cos(-midAngle * RADIAN);
// // //   const y = cy + radius * Math.sin(-midAngle * RADIAN);

// // //   return (
// // //     <text
// // //       x={x}
// // //       y={y}
// // //       fill="#000"
// // //       textAnchor="middle"
// // //       dominantBaseline="central"
// // //       fontSize={12}
// // //       fontWeight={600}
// // //     >
// // //       {`${name} ${Math.round(percent * 100)}%`}
// // //     </text>
// // //   );
// // // };

// // // export default function StudentDashboard() {
// // //   const studentId = localStorage.getItem("studentId");

// // //   const [student, setStudent] = useState<any>(null);
// // //   const [studentClass, setStudentClass] = useState<any>(null);
// // //   const [teacher, setTeacher] = useState<any>(null);

// // //   const [marks, setMarks] = useState<any[]>([]);
// // //   const [timetable, setTimetable] = useState<any[]>([]);
// // //   const [attendance, setAttendance] = useState({
// // //     totalPresent: 0,
// // //     totalAbsent: 0,
// // //     totalDays: 0,
// // //     attendancePercentage: 0,
// // //     totalNotMarked: 0,
// // //   });

// // //   const [fees, setFees] = useState<any[]>([]);

// // //   const [todayMood, setTodayMood] = useState<any>(null);
// // //   const [overallMood, setOverallMood] = useState<any>(null);

// // //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// // //   // ---------------- LOAD DATA ----------------
// // //   useEffect(() => {
// // //     if (!studentId) return;

// // //     loadProfile();
// // //     loadMarks();
// // //     loadFees();
// // //     loadTodayMood();
// // //     loadOverallMood();

// // //   }, [studentId]);

// // //   async function loadProfile() {
// // //     const res = await api.get(`/students/byStudentId/${studentId}`);
// // //     setStudent(res.data);

// // //     loadTimetable();
// // //     loadAttendance(res.data._id);
// // //     loadClass(res.data.classId);
// // //   }

// // //   async function loadClass(classId: string) {
// // //     const res = await api.get(`/classes/${classId}`);
// // //     setStudentClass(res.data);

// // //     if (res.data?.teacherId) {
// // //       loadTeacher(res.data.teacherId);
// // //     }
// // //   }

// // //   async function loadTeacher(teacherId: string) {
// // //     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
// // //     setTeacher(res.data);
// // //   }

// // //   async function loadMarks() {
// // //     const res = await api.get(`/marks/byStudent/${studentId}`);
// // //     setMarks(res.data || []);
// // //   }

// // //   async function loadTimetable() {
// // //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// // //     setTimetable(res.data || []);
// // //   }

// // //   async function loadAttendance(studentId: string) {
// // //     const res = await api.get(`/attendance/summary/${studentId}`);
// // //     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
// // //   }

// // //   async function loadFees() {
// // //     const res = await api.get(`/fees/byStudent/${studentId}`);
// // //     setFees(res.data || []);
// // //   }

// // //   async function loadTodayMood() {
// // //     const res = await api.get(`/feedback/feedback/student/${studentId}/today`);
// // //     setTodayMood(res.data);
// // //   }

// // //   async function loadOverallMood() {
// // //     const res = await api.get(`/feedback/feedback/student/${studentId}/overall`);
// // //     setOverallMood(res.data);
// // //   }

// // //   // ---------------- DERIVED VALUES ----------------
// // //   const avgMarks = marks.length
// // //     ? Math.round(
// // //         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
// // //           marks.length
// // //       )
// // //     : 0;

// // //   const todaysClasses = timetable.filter((t) => t.day === today);

// // //   const pendingFees = fees.filter((f) => f.status !== "paid").length;

// // //   const attendanceChart = [
// // //     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
// // //     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
// // //     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
// // //   ];

// // //   const todayMoodChart =
// // //     todayMood?.total > 0
// // //       ? [
// // //           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
// // //           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
// // //         ]
// // //       : [];

// // //   const overallMoodChart =
// // //     overallMood?.total > 0
// // //       ? [
// // //           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
// // //           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
// // //         ]
// // //       : [];

// // //   return (
// // //     <div className="space-y-8">

// // //       {/* HEADER */}
// // //       {student && (
// // //         <div className="flex items-center gap-4">
// // //           <Avatar className="h-16 w-16">
// // //             <AvatarFallback className="bg-student text-xl">
// // //               {student.name?.slice(0, 2).toUpperCase()}
// // //             </AvatarFallback>
// // //           </Avatar>

// // //           <div>
// // //             <h1 className="text-3xl font-bold">{student.name}</h1>
// // //             <p className="text-muted-foreground">
// // //               Roll No: {student.rollNumber}
// // //             </p>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* STATS */}
// // //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

// // //         <StatCard
// // //           title="Attendance"
// // //           value={`${attendance.attendancePercentage}%`}
// // //           icon={CheckCircle}
// // //           variant="student"
// // //         />

// // //         <StatCard
// // //           title="Average Marks"
// // //           value={`${avgMarks}%`}
// // //           icon={FileText}
// // //           variant="student"
// // //         />

// // //         <StatCard
// // //           title="Classes Today"
// // //           value={todaysClasses.length}
// // //           icon={Calendar}
// // //           variant="student"
// // //         />

// // //         <StatCard
// // //           title="Fee Status"
// // //           value={pendingFees === 0 ? "Paid" : "Pending"}
// // //           icon={CreditCard}
// // //           variant="student"
// // //         />

// // //       </div>

// // //       {/* CLASS + TEACHER */}
// // //       {studentClass && (
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Class Details</CardTitle>
// // //           </CardHeader>

// // //           <CardContent className="space-y-2 text-sm">
// // //             <p>
// // //               <b>Class:</b> {studentClass.className} - {studentClass.section}
// // //             </p>
// // //             <p>
// // //               <b>Year:</b> {studentClass.year}
// // //             </p>

// // //             {teacher && (
// // //               <div className="mt-3 p-3 rounded bg-muted/40">
// // //                 <div className="flex items-center gap-2">
// // //                   <User size={18} />
// // //                   <p className="font-medium">Class Teacher</p>
// // //                 </div>

// // //                 <p className="mt-1">
// // //                   <b>Name:</b> {teacher.name}
// // //                 </p>
// // //                 <p>
// // //                   <b>Email:</b> {teacher.email}
// // //                 </p>
// // //                 <p>
// // //                   <b>Phone:</b> {teacher.phone}
// // //                 </p>
// // //               </div>
// // //             )}
// // //           </CardContent>
// // //         </Card>
// // //       )}

// // //       {/* MAIN GRID */}
// // //       <div className="grid gap-6 lg:grid-cols-3">

// // //         {/* Attendance */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Attendance Overview</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="h-48">
// // //               <ResponsiveContainer width="100%" height="100%">
// // //                 <PieChart>
// // //                   <Tooltip />
// // //                   <Pie
// // //                     data={attendanceChart}
// // //                     innerRadius={50}
// // //                     outerRadius={80}
// // //                     dataKey="value"
// // //                     label={renderLabel}
// // //                   >
// // //                     {attendanceChart.map((e, i) => (
// // //                       <Cell key={i} fill={e.color} />
// // //                     ))}
// // //                   </Pie>
// // //                 </PieChart>
// // //               </ResponsiveContainer>
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //         {/* TODAY MOOD */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Today's Mood</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="h-48">
// // //               <ResponsiveContainer width="100%" height="100%">
// // //                 <PieChart>
// // //                   <Tooltip />
// // //                   <Pie
// // //                     data={todayMoodChart}
// // //                     innerRadius={50}
// // //                     outerRadius={80}
// // //                     dataKey="value"
// // //                     label={renderLabel}
// // //                   >
// // //                     {todayMoodChart.map((e, i) => (
// // //                       <Cell key={i} fill={e.color} />
// // //                     ))}
// // //                   </Pie>
// // //                 </PieChart>
// // //               </ResponsiveContainer>
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //         {/* OVERALL MOOD */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Overall Mood</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="h-48">
// // //               <ResponsiveContainer width="100%" height="100%">
// // //                 <PieChart>
// // //                   <Tooltip />
// // //                   <Pie
// // //                     data={overallMoodChart}
// // //                     innerRadius={50}
// // //                     outerRadius={80}
// // //                     dataKey="value"
// // //                     label={renderLabel}
// // //                   >
// // //                     {overallMoodChart.map((e, i) => (
// // //                       <Cell key={i} fill={e.color} />
// // //                     ))}
// // //                   </Pie>
// // //                 </PieChart>
// // //               </ResponsiveContainer>
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //       </div>

// // //       {/* TIMETABLE + MARKS */}
// // //       <div className="grid gap-6 lg:grid-cols-2">

// // //         {/* Timetable */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Today's Timetable</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="space-y-2">
// // //               {todaysClasses.map((c) => (
// // //                 <div
// // //                   key={c._id}
// // //                   className="flex justify-between p-2 rounded bg-student-muted text-sm"
// // //                 >
// // //                   <span className="font-medium">{c.subject}</span>
// // //                   <span className="text-muted-foreground">{c.time}</span>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //         {/* Marks */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Recent Marks</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="space-y-2">
// // //               {marks.slice(0, 6).map((m) => (
// // //                 <div
// // //                   key={m._id}
// // //                   className="flex justify-between p-2 rounded bg-muted/50 text-sm"
// // //                 >
// // //                   <span>{m.subject}</span>
// // //                   <span className="font-bold text-student">
// // //                     {m.grade}
// // //                   </span>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //       </div>

// // //     </div>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import api from "@/api/api";

// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// // import {
// //   Calendar,
// //   CheckCircle,
// //   FileText,
// //   CreditCard,
// //   User,
// // } from "lucide-react";

// // import {
// //   PieChart,
// //   Pie,
// //   Cell,
// //   ResponsiveContainer,
// //   Tooltip,
// // } from "recharts";

// // // ---------- % LABEL (CENTERED, BLACK, CLEAN) ----------
// // const renderLabel = (props: any) => {
// //   const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;

// //   const RADIAN = Math.PI / 180;
// //   const radius = innerRadius + (outerRadius - innerRadius) * 0.42;

// //   const x = cx + radius * Math.cos(-midAngle * RADIAN);
// //   const y = cy + radius * Math.sin(-midAngle * RADIAN);

// //   return (
// //     <text
// //       x={x}
// //       y={y}
// //       fill="#000"
// //       textAnchor="middle"
// //       dominantBaseline="central"
// //       style={{ fontSize: 13, fontWeight: 700 }}
// //     >
// //       {`${Math.round(percent * 100)}%`}
// //     </text>
// //   );
// // };

// // // ---------- LEGEND BELOW CHART ----------
// // const LegendLabel = ({ name, value, color }: any) => (
// //   <div className="flex items-center gap-2 text-sm">
// //     <div className="w-3 h-3 rounded-full" style={{ background: color }} />
// //     <span className="font-medium">{name}</span>
// //     <span className="text-muted-foreground text-xs">({value})</span>
// //   </div>
// // );

// // export default function StudentDashboard() {

// //   const studentId = localStorage.getItem("studentId");

// //   const [student, setStudent] = useState<any>(null);
// //   const [studentClass, setStudentClass] = useState<any>(null);
// //   const [teacher, setTeacher] = useState<any>(null);

// //   const [marks, setMarks] = useState<any[]>([]);
// //   const [timetable, setTimetable] = useState<any[]>([]);
// //   const [attendance, setAttendance] = useState({
// //     totalPresent: 0,
// //     totalAbsent: 0,
// //     totalDays: 0,
// //     attendancePercentage: 0,
// //     totalNotMarked: 0,
// //   });

// //   const [fees, setFees] = useState<any[]>([]);

// //   const [todayMood, setTodayMood] = useState<any>(null);
// //   const [overallMood, setOverallMood] = useState<any>(null);

// //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// //   // ================= LOAD DATA =================
// //   useEffect(() => {
// //     if (!studentId) return;

// //     loadProfile();
// //     loadMarks();
// //     loadFees();
// //     loadTodayMood();
// //     loadOverallMood();

// //   }, [studentId]);

// //   async function loadProfile() {
// //     const res = await api.get(`/students/byStudentId/${studentId}`);
// //     setStudent(res.data);

// //     loadTimetable();
// //     loadAttendance(res.data._id);
// //     loadClass(res.data.classId);
// //   }

// //   async function loadClass(classId: string) {
// //     const res = await api.get(`/classes/${classId}`);
// //     setStudentClass(res.data);

// //     if (res.data?.teacherId) {
// //       loadTeacher(res.data.teacherId);
// //     }
// //   }

// //   async function loadTeacher(teacherId: string) {
// //     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
// //     setTeacher(res.data);
// //   }

// //   async function loadMarks() {
// //     const res = await api.get(`/marks/byStudent/${studentId}`);
// //     setMarks(res.data || []);
// //   }

// //   async function loadTimetable() {
// //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// //     setTimetable(res.data || []);
// //   }

// //   async function loadAttendance(studentId: string) {
// //     const res = await api.get(`/attendance/summary/${studentId}`);
// //     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
// //   }

// //   async function loadFees() {
// //     const res = await api.get(`/fees/byStudent/${studentId}`);
// //     setFees(res.data || []);
// //   }

// //   async function loadTodayMood() {
// //     const res = await api.get(`/feedback/student/${studentId}/today`);
// //     setTodayMood(res.data);
// //   }

// //   async function loadOverallMood() {
// //     const res = await api.get(`/feedback/student/${studentId}/overall`);
// //     setOverallMood(res.data);
// //   }

// //   // ================= DERIVED VALUES =================

// //   const avgMarks = marks.length
// //     ? Math.round(
// //         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
// //           marks.length
// //       )
// //     : 0;

// //   const todaysClasses = timetable.filter((t) => t.day === today);

// //   const pendingFees = fees.filter((f) => f.status !== "paid").length;

// //   const attendanceChart = [
// //     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
// //     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
// //     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
// //   ];

// //   const todayMoodChart =
// //     todayMood?.total > 0
// //       ? [
// //           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
// //           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
// //         ]
// //       : [];

// //   const overallMoodChart =
// //     overallMood?.total > 0
// //       ? [
// //           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
// //           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
// //         ]
// //       : [];

// //   return (
// //     <div className="space-y-8">

// //       {/* HEADER */}
// //       {student && (
// //         <div className="flex items-center gap-4">
// //           <Avatar className="h-16 w-16">
// //             <AvatarFallback className="bg-student text-xl">
// //               {student.name?.slice(0, 2).toUpperCase()}
// //             </AvatarFallback>
// //           </Avatar>

// //           <div>
// //             <h1 className="text-3xl font-bold">{student.name}</h1>
// //             <p className="text-muted-foreground">
// //               Roll No: {student.rollNumber}
// //             </p>
// //           </div>
// //         </div>
// //       )}

// //       {/* STATS */}
// //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

// //         <StatCard
// //           title="Attendance"
// //           value={`${attendance.attendancePercentage}%`}
// //           icon={CheckCircle}
// //           variant="student"
// //         />

// //         <StatCard
// //           title="Average Marks"
// //           value={`${avgMarks}%`}
// //           icon={FileText}
// //           variant="student"
// //         />

// //         <StatCard
// //           title="Classes Today"
// //           value={todaysClasses.length}
// //           icon={Calendar}
// //           variant="student"
// //         />

// //         <StatCard
// //           title="Fee Status"
// //           value={pendingFees === 0 ? "Paid" : "Pending"}
// //           icon={CreditCard}
// //           variant="student"
// //         />

// //       </div>

// //       {/* CLASS + TEACHER */}
// //       {studentClass && (
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Class Details</CardTitle>
// //           </CardHeader>

// //           <CardContent className="space-y-2 text-sm">
// //             <p>
// //               <b>Class:</b> {studentClass.className} - {studentClass.section}
// //             </p>
// //             <p>
// //               <b>Year:</b> {studentClass.year}
// //             </p>

// //             {teacher && (
// //               <div className="mt-3 p-3 rounded bg-muted/40">
// //                 <div className="flex items-center gap-2">
// //                   <User size={18} />
// //                   <p className="font-medium">Class Teacher</p>
// //                 </div>

// //                 <p className="mt-1"><b>Name:</b> {teacher.name}</p>
// //                 <p><b>Email:</b> {teacher.email}</p>
// //                 <p><b>Phone:</b> {teacher.phone}</p>
// //               </div>
// //             )}

// //           </CardContent>
// //         </Card>
// //       )}

// //       {/* ================= PIE CHART GRID ================= */}
// //       <div className="grid gap-6 lg:grid-cols-3">

// //         {/* Attendance */}
// //         <Card>
// //           <CardHeader><CardTitle>Attendance Overview</CardTitle></CardHeader>

// //           <CardContent className="space-y-3">

// //             <div className="h-52">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <PieChart>
// //                   <Tooltip />

// //                   <Pie
// //                     data={attendanceChart}
// //                     innerRadius={55}
// //                     outerRadius={85}
// //                     dataKey="value"
// //                     labelLine={false}
// //                     label={renderLabel}
// //                     animationDuration={800}
// //                   >
// //                     {attendanceChart.map((e, i) => (
// //                       <Cell key={i} fill={e.color} />
// //                     ))}
// //                   </Pie>

// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </div>

// //             <div className="flex justify-around">
// //               {attendanceChart.map(e => (
// //                 <LegendLabel key={e.name} {...e} />
// //               ))}
// //             </div>

// //           </CardContent>
// //         </Card>

// //         {/* Today Mood */}
// //         <Card>
// //           <CardHeader><CardTitle>Today's Mood</CardTitle></CardHeader>

// //           <CardContent className="space-y-3">
// //             <div className="h-52">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <PieChart>
// //                   <Tooltip />

// //                   <Pie
// //                     data={todayMoodChart}
// //                     innerRadius={55}
// //                     outerRadius={85}
// //                     dataKey="value"
// //                     labelLine={false}
// //                     label={renderLabel}
// //                     animationDuration={800}
// //                   >
// //                     {todayMoodChart.map((e, i) => (
// //                       <Cell key={i} fill={e.color} />
// //                     ))}
// //                   </Pie>

// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </div>

// //             <div className="flex justify-around">
// //               {todayMoodChart.map(e => (
// //                 <LegendLabel key={e.name} {...e} />
// //               ))}
// //             </div>
// //           </CardContent>
// //         </Card>

// //         {/* Overall Mood */}
// //         <Card>
// //           <CardHeader><CardTitle>Overall Mood</CardTitle></CardHeader>

// //           <CardContent className="space-y-3">
// //             <div className="h-52">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <PieChart>
// //                   <Tooltip />

// //                   <Pie
// //                     data={overallMoodChart}
// //                     innerRadius={55}
// //                     outerRadius={85}
// //                     dataKey="value"
// //                     labelLine={false}
// //                     label={renderLabel}
// //                     animationDuration={800}
// //                   >
// //                     {overallMoodChart.map((e, i) => (
// //                       <Cell key={i} fill={e.color} />
// //                     ))}
// //                   </Pie>

// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </div>

// //             <div className="flex justify-around">
// //               {overallMoodChart.map(e => (
// //                 <LegendLabel key={e.name} {...e} />
// //               ))}
// //             </div>
// //           </CardContent>
// //         </Card>

// //       </div>

// //       {/* ================= TIMETABLE + MARKS ================= */}
// //       <div className="grid gap-6 lg:grid-cols-2">

// //         {/* Timetable */}
// //         <Card>
// //           <CardHeader><CardTitle>Today's Timetable</CardTitle></CardHeader>
// //           <CardContent>
// //             <div className="space-y-2">
// //               {todaysClasses.map(c => (
// //                 <div
// //                   key={c._id}
// //                   className="flex justify-between p-2 rounded bg-student-muted text-sm"
// //                 >
// //                   <span className="font-medium">{c.subject}</span>
// //                   <span className="text-muted-foreground">{c.time}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </CardContent>
// //         </Card>

// //         {/* Marks */}
// //         <Card>
// //           <CardHeader><CardTitle>Recent Marks</CardTitle></CardHeader>
// //           <CardContent>
// //             <div className="space-y-2">
// //               {marks.slice(0, 6).map(m => (
// //                 <div
// //                   key={m._id}
// //                   className="flex justify-between p-2 rounded bg-muted/50 text-sm"
// //                 >
// //                   <span>{m.subject}</span>
// //                   <span className="font-bold text-student">{m.grade}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </CardContent>
// //         </Card>

// //       </div>

// //     </div>
// //   );
// // }

// // import { useEffect, useState } from "react";
// // import api from "@/api/api";

// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// // import {
// //   Calendar,
// //   CheckCircle,
// //   FileText,
// //   CreditCard,
// //   User,
// //   GraduationCap,
// //   Mail,
// //   Phone,
// //   Award,
// // } from "lucide-react";

// // import {
// //   PieChart,
// //   Pie,
// //   Cell,
// //   ResponsiveContainer,
// //   Tooltip,
// // } from "recharts";

// // // ---------- % LABEL (CENTERED, BLACK, CLEAN) ----------
// // const renderLabel = (props: any) => {
// //   const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;

// //   const RADIAN = Math.PI / 180;
// //   const radius = innerRadius + (outerRadius - innerRadius) * 0.42;

// //   const x = cx + radius * Math.cos(-midAngle * RADIAN);
// //   const y = cy + radius * Math.sin(-midAngle * RADIAN);

// //   return (
// //     <text
// //       x={x}
// //       y={y}
// //       fill="#000"
// //       textAnchor="middle"
// //       dominantBaseline="central"
// //       style={{ fontSize: 14, fontWeight: 600 }}
// //     >
// //       {`${Math.round(percent * 100)}%`}
// //     </text>
// //   );
// // };

// // // ---------- LEGEND BELOW CHART ----------
// // const LegendLabel = ({ name, value, color }: any) => (
// //   <div className="flex items-center gap-2 text-sm">
// //     <div className="w-3 h-3 rounded-sm" style={{ background: color }} />
// //     <span className="font-medium text-gray-700">{name}</span>
// //     <span className="text-gray-500 text-xs">({value})</span>
// //   </div>
// // );

// // export default function StudentDashboard() {

// //   const studentId = localStorage.getItem("studentId");

// //   const [student, setStudent] = useState<any>(null);
// //   const [studentClass, setStudentClass] = useState<any>(null);
// //   const [teacher, setTeacher] = useState<any>(null);

// //   const [marks, setMarks] = useState<any[]>([]);
// //   const [timetable, setTimetable] = useState<any[]>([]);
// //   const [attendance, setAttendance] = useState({
// //     totalPresent: 0,
// //     totalAbsent: 0,
// //     totalDays: 0,
// //     attendancePercentage: 0,
// //     totalNotMarked: 0,
// //   });

// //   const [fees, setFees] = useState<any[]>([]);

// //   const [todayMood, setTodayMood] = useState<any>(null);
// //   const [overallMood, setOverallMood] = useState<any>(null);

// //   const today = new Date().toLocaleString("en-US", { weekday: "long" });

// //   // ================= LOAD DATA =================
// //   useEffect(() => {
// //     if (!studentId) return;

// //     loadProfile();
// //     loadMarks();
// //     loadFees();
// //     loadTodayMood();
// //     loadOverallMood();

// //   }, [studentId]);

// //   async function loadProfile() {
// //     const res = await api.get(`/students/byStudentId/${studentId}`);
// //     setStudent(res.data);

// //     loadTimetable();
// //     loadAttendance(res.data._id);
// //     loadClass(res.data.classId);
// //   }

// //   async function loadClass(classId: string) {
// //     const res = await api.get(`/classes/${classId}`);
// //     setStudentClass(res.data);

// //     if (res.data?.teacherId) {
// //       loadTeacher(res.data.teacherId);
// //     }
// //   }

// //   async function loadTeacher(teacherId: string) {
// //     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
// //     setTeacher(res.data);
// //   }

// //   async function loadMarks() {
// //     const res = await api.get(`/marks/byStudent/${studentId}`);
// //     setMarks(res.data || []);
// //   }

// //   async function loadTimetable() {
// //     const res = await api.get(`/timetable/byStudent/${studentId}`);
// //     setTimetable(res.data || []);
// //   }

// //   async function loadAttendance(studentId: string) {
// //     const res = await api.get(`/attendance/summary/${studentId}`);
// //     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
// //   }

// //   async function loadFees() {
// //     const res = await api.get(`/fees/byStudent/${studentId}`);
// //     setFees(res.data || []);
// //   }

// //   async function loadTodayMood() {
// //     const res = await api.get(`/feedback/student/${studentId}/today`);
// //     setTodayMood(res.data);
// //   }

// //   async function loadOverallMood() {
// //     const res = await api.get(`/feedback/student/${studentId}/overall`);
// //     setOverallMood(res.data);
// //   }

// //   // ================= DERIVED VALUES =================

// //   const avgMarks = marks.length
// //     ? Math.round(
// //         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
// //           marks.length
// //       )
// //     : 0;

// //   const todaysClasses = timetable.filter((t) => t.day === today);

// //   const pendingFees = fees.filter((f) => f.status !== "paid").length;

// //   const attendanceChart = [
// //     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
// //     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
// //     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
// //   ];

// //   const todayMoodChart =
// //     todayMood?.total > 0
// //       ? [
// //           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
// //           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
// //         ]
// //       : [];

// //   const overallMoodChart =
// //     overallMood?.total > 0
// //       ? [
// //           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
// //           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
// //         ]
// //       : [];

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 p-6">
// //       <div className="max-w-7xl mx-auto space-y-6">

// //         {/* OFFICIAL HEADER */}
// //         {student && (
// //           <Card className="border-t-4 border-t-blue-600 shadow-lg">
// //             <CardContent className="pt-6">
// //               <div className="flex items-start justify-between">
// //                 <div className="flex items-center gap-6">
// //                   <Avatar className="h-24 w-24 border-4 border-blue-100 shadow-md">
// //                     <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-2xl font-bold">
// //                       {student.name?.slice(0, 2).toUpperCase()}
// //                     </AvatarFallback>
// //                   </Avatar>

// //                   <div className="space-y-2">
// //                     <div className="flex items-center gap-3">
// //                       <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
// //                         {student.name}
// //                       </h1>
// //                       <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold flex items-center gap-1">
// //                         <GraduationCap className="w-3 h-3" />
// //                         Student
// //                       </span>
// //                     </div>

// //                     <div className="flex items-center gap-6 text-sm text-gray-600">
// //                       <div className="flex items-center gap-2">
// //                         <Award className="w-4 h-4" />
// //                         <span className="font-semibold">Roll No:</span>
// //                         <span>{student.rollNumber}</span>
// //                       </div>
// //                       {studentClass && (
// //                         <div className="flex items-center gap-2">
// //                           <span className="font-semibold">Class:</span>
// //                           <span>{studentClass.className} - {studentClass.section}</span>
// //                         </div>
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>

// //                 <div className="text-right text-sm text-gray-500">
// //                   <div className="font-semibold text-gray-700">Academic Year</div>
// //                   <div>{studentClass?.year || "2024-2025"}</div>
// //                 </div>
// //               </div>
// //             </CardContent>
// //           </Card>
// //         )}

// //         {/* PERFORMANCE METRICS */}
// //         <div>
// //           <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
// //             <div className="h-1 w-8 bg-blue-600 rounded"></div>
// //             Performance Overview
// //           </h2>

// //           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
// //             <StatCard
// //               title="Attendance Rate"
// //               value={`${attendance.attendancePercentage}%`}
// //               icon={CheckCircle}
// //               variant="student"
// //             />

// //             <StatCard
// //               title="Average Score"
// //               value={`${avgMarks}%`}
// //               icon={FileText}
// //               variant="student"
// //             />

// //             <StatCard
// //               title="Today's Classes"
// //               value={todaysClasses.length}
// //               icon={Calendar}
// //               variant="student"
// //             />

// //             <StatCard
// //               title="Fee Status"
// //               value={pendingFees === 0 ? "Cleared" : `${pendingFees} Pending`}
// //               icon={CreditCard}
// //               variant="student"
// //             />
// //           </div>
// //         </div>

// //         {/* CLASS + TEACHER INFO */}
// //         {studentClass && (
// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
// //               <div className="h-1 w-8 bg-blue-600 rounded"></div>
// //               Class Information
// //             </h2>

// //             <Card className="shadow-md">
// //               <CardContent className="pt-6">
// //                 <div className="grid md:grid-cols-2 gap-6">

// //                   <div className="space-y-3">
// //                     <h3 className="font-semibold text-gray-900 text-base border-b pb-2">Class Details</h3>
// //                     <div className="space-y-2 text-sm">
// //                       <div className="flex justify-between py-1">
// //                         <span className="text-gray-600">Class Name:</span>
// //                         <span className="font-semibold text-gray-900">{studentClass.className}</span>
// //                       </div>
// //                       <div className="flex justify-between py-1">
// //                         <span className="text-gray-600">Section:</span>
// //                         <span className="font-semibold text-gray-900">{studentClass.section}</span>
// //                       </div>
// //                       <div className="flex justify-between py-1">
// //                         <span className="text-gray-600">Academic Year:</span>
// //                         <span className="font-semibold text-gray-900">{studentClass.year}</span>
// //                       </div>
// //                     </div>
// //                   </div>

// //                   {teacher && (
// //                     <div className="space-y-3">
// //                       <h3 className="font-semibold text-gray-900 text-base border-b pb-2">Class Teacher</h3>
// //                       <div className="space-y-2 text-sm">
// //                         <div className="flex items-start gap-2">
// //                           <User className="w-4 h-4 mt-0.5 text-gray-500" />
// //                           <div className="flex-1">
// //                             <div className="text-gray-600">Name</div>
// //                             <div className="font-semibold text-gray-900">{teacher.name}</div>
// //                           </div>
// //                         </div>
// //                         <div className="flex items-start gap-2">
// //                           <Mail className="w-4 h-4 mt-0.5 text-gray-500" />
// //                           <div className="flex-1">
// //                             <div className="text-gray-600">Email</div>
// //                             <div className="font-semibold text-gray-900 break-all">{teacher.email}</div>
// //                           </div>
// //                         </div>
// //                         <div className="flex items-start gap-2">
// //                           <Phone className="w-4 h-4 mt-0.5 text-gray-500" />
// //                           <div className="flex-1">
// //                             <div className="text-gray-600">Phone</div>
// //                             <div className="font-semibold text-gray-900">{teacher.phone}</div>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   )}

// //                 </div>
// //               </CardContent>
// //             </Card>
// //           </div>
// //         )}

// //         {/* ================= ANALYTICS CHARTS ================= */}
// //         <div>
// //           <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
// //             <div className="h-1 w-8 bg-blue-600 rounded"></div>
// //             Analytics Dashboard
// //           </h2>

// //           <div className="grid gap-6 lg:grid-cols-3">

// //             {/* Attendance */}
// //             <Card className="shadow-md">
// //               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100">
// //                 <CardTitle className="text-base font-semibold">Attendance Overview</CardTitle>
// //               </CardHeader>

// //               <CardContent className="pt-6 space-y-4">
// //                 <div className="h-52">
// //                   <ResponsiveContainer width="100%" height="100%">
// //                     <PieChart>
// //                       <Tooltip />
// //                       <Pie
// //                         data={attendanceChart}
// //                         innerRadius={55}
// //                         outerRadius={85}
// //                         dataKey="value"
// //                         labelLine={false}
// //                         label={renderLabel}
// //                         animationDuration={800}
// //                       >
// //                         {attendanceChart.map((e, i) => (
// //                           <Cell key={i} fill={e.color} />
// //                         ))}
// //                       </Pie>
// //                     </PieChart>
// //                   </ResponsiveContainer>
// //                 </div>

// //                 <div className="flex flex-wrap justify-center gap-4 pt-2 border-t">
// //                   {attendanceChart.map(e => (
// //                     <LegendLabel key={e.name} {...e} />
// //                   ))}
// //                 </div>
// //               </CardContent>
// //             </Card>

// //             {/* Today Mood */}
// //             <Card className="shadow-md">
// //               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100">
// //                 <CardTitle className="text-base font-semibold">Today's Mood</CardTitle>
// //               </CardHeader>

// //               <CardContent className="pt-6 space-y-4">
// //                 <div className="h-52">
// //                   <ResponsiveContainer width="100%" height="100%">
// //                     <PieChart>
// //                       <Tooltip />
// //                       <Pie
// //                         data={todayMoodChart}
// //                         innerRadius={55}
// //                         outerRadius={85}
// //                         dataKey="value"
// //                         labelLine={false}
// //                         label={renderLabel}
// //                         animationDuration={800}
// //                       >
// //                         {todayMoodChart.map((e, i) => (
// //                           <Cell key={i} fill={e.color} />
// //                         ))}
// //                       </Pie>
// //                     </PieChart>
// //                   </ResponsiveContainer>
// //                 </div>

// //                 <div className="flex flex-wrap justify-center gap-4 pt-2 border-t">
// //                   {todayMoodChart.map(e => (
// //                     <LegendLabel key={e.name} {...e} />
// //                   ))}
// //                 </div>
// //               </CardContent>
// //             </Card>

// //             {/* Overall Mood */}
// //             <Card className="shadow-md">
// //               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100">
// //                 <CardTitle className="text-base font-semibold">Overall Mood</CardTitle>
// //               </CardHeader>

// //               <CardContent className="pt-6 space-y-4">
// //                 <div className="h-52">
// //                   <ResponsiveContainer width="100%" height="100%">
// //                     <PieChart>
// //                       <Tooltip />
// //                       <Pie
// //                         data={overallMoodChart}
// //                         innerRadius={55}
// //                         outerRadius={85}
// //                         dataKey="value"
// //                         labelLine={false}
// //                         label={renderLabel}
// //                         animationDuration={800}
// //                       >
// //                         {overallMoodChart.map((e, i) => (
// //                           <Cell key={i} fill={e.color} />
// //                         ))}
// //                       </Pie>
// //                     </PieChart>
// //                   </ResponsiveContainer>
// //                 </div>

// //                 <div className="flex flex-wrap justify-center gap-4 pt-2 border-t">
// //                   {overallMoodChart.map(e => (
// //                     <LegendLabel key={e.name} {...e} />
// //                   ))}
// //                 </div>
// //               </CardContent>
// //             </Card>

// //           </div>
// //         </div>

// //         {/* ================= TIMETABLE + MARKS ================= */}
// //         <div>
// //           <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
// //             <div className="h-1 w-8 bg-blue-600 rounded"></div>
// //             Academic Records
// //           </h2>

// //           <div className="grid gap-6 lg:grid-cols-2">

// //             {/* Timetable */}
// //             <Card className="shadow-md">
// //               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100">
// //                 <CardTitle className="text-base font-semibold flex items-center gap-2">
// //                   <Calendar className="w-4 h-4" />
// //                   Today's Schedule ({today})
// //                 </CardTitle>
// //               </CardHeader>

// //               <CardContent className="pt-4">
// //                 <div className="space-y-2">
// //                   {todaysClasses.length > 0 ? (
// //                     todaysClasses.map((c, index) => (
// //                       <div
// //                         key={c._id}
// //                         className="flex items-center justify-between p-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-transparent hover:border-blue-200 transition-colors"
// //                       >
// //                         <div className="flex items-center gap-3">
// //                           <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
// //                             {index + 1}
// //                           </div>
// //                           <span className="font-semibold text-gray-900">{c.subject}</span>
// //                         </div>
// //                         <span className="text-sm text-gray-600 font-medium">{c.time}</span>
// //                       </div>
// //                     ))
// //                   ) : (
// //                     <div className="text-center py-8 text-gray-500">
// //                       No classes scheduled for today
// //                     </div>
// //                   )}
// //                 </div>
// //               </CardContent>
// //             </Card>

// //             {/* Marks */}
// //             <Card className="shadow-md">
// //               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100">
// //                 <CardTitle className="text-base font-semibold flex items-center gap-2">
// //                   <Award className="w-4 h-4" />
// //                   Recent Assessment Results
// //                 </CardTitle>
// //               </CardHeader>

// //               <CardContent className="pt-4">
// //                 <div className="space-y-2">
// //                   {marks.slice(0, 6).length > 0 ? (
// //                     marks.slice(0, 6).map(m => (
// //                       <div
// //                         key={m._id}
// //                         className="flex items-center justify-between p-3 rounded-lg border hover:border-gray-300 transition-colors"
// //                       >
// //                         <span className="font-medium text-gray-900">{m.subject}</span>
// //                         <span className="font-bold text-base px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded">
// //                           {m.grade}
// //                         </span>
// //                       </div>
// //                     ))
// //                   ) : (
// //                     <div className="text-center py-8 text-gray-500">
// //                       No assessment results available
// //                     </div>
// //                   )}
// //                 </div>
// //               </CardContent>
// //             </Card>

// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import api from "@/api/api";

// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// import {
//   Calendar,
//   CheckCircle,
//   FileText,
//   CreditCard,
//   User,
//   GraduationCap,
//   Mail,
//   Phone,
//   Award,
// } from "lucide-react";

// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// // ---------- % LABEL (CENTERED, BLACK, CLEAN) ----------
// const renderLabel = (props: any) => {
//   const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;

//   const RADIAN = Math.PI / 180;
//   const radius = innerRadius + (outerRadius - innerRadius) * 0.42;

//   const x = cx + radius * Math.cos(-midAngle * RADIAN);
//   const y = cy + radius * Math.sin(-midAngle * RADIAN);

//   return (
//     <text
//       x={x}
//       y={y}
//       fill="#000"
//       textAnchor="middle"
//       dominantBaseline="central"
//       style={{ fontSize: 12, fontWeight: 600 }}
//     >
//       {`${Math.round(percent * 100)}%`}
//     </text>
//   );
// };

// // ---------- LEGEND BELOW CHART ----------
// const LegendLabel = ({ name, value, color }: any) => (
//   <div className="flex items-center gap-2 text-xs sm:text-sm">
//     <div
//       className="w-3 h-3 rounded-sm flex-shrink-0"
//       style={{ background: color }}
//     />
//     <span className="font-medium text-gray-700">{name}</span>
//     <span className="text-gray-500 text-xs">({value})</span>
//   </div>
// );

// export default function StudentDashboard() {
//   const studentId = localStorage.getItem("studentId");

//   const [student, setStudent] = useState<any>(null);
//   const [studentClass, setStudentClass] = useState<any>(null);
//   const [teacher, setTeacher] = useState<any>(null);
//   const [todayAttendance, setTodayAttendance] = useState<any>(null);
//   const [marks, setMarks] = useState<any[]>([]);
//   const [timetable, setTimetable] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState({
//     totalPresent: 0,
//     totalAbsent: 0,
//     totalDays: 0,
//     attendancePercentage: 0,
//     totalNotMarked: 0,
//   });

//   const [fees, setFees] = useState<any[]>([]);

//   const [todayMood, setTodayMood] = useState<any>(null);
//   const [overallMood, setOverallMood] = useState<any>(null);

//   const today = new Date().toLocaleString("en-US", { weekday: "long" });

//   // ================= LOAD DATA =================
//   useEffect(() => {
//     if (!studentId) return;

//     loadProfile();
//     loadMarks();
//     loadFees();
//     loadTodayMood();
//     loadOverallMood();
//     loadTodayAttendance();
//   }, [studentId]);

//   async function loadTodayAttendance() {
//     try {
//       const res = await api.get(`/attendance/today/${studentId}`);
//       setTodayAttendance(res.data?.data || null);
//     } catch (err) {
//       console.log(err);
//     }
//   }

//   const getEmojiStatus = (status?: string) => {
//     if (status === "present") return "🙂 Present";
//     if (status === "absent") return "❌ Absent";
//     return "⏳ Not Marked";
//   };

//   async function loadProfile() {
//     const res = await api.get(`/students/byStudentId/${studentId}`);
//     setStudent(res.data);

//     loadTimetable();
//     loadAttendance(res.data._id);
//     loadClass(res.data.classId);
//   }

//   async function loadClass(classId: string) {
//     const res = await api.get(`/classes/${classId}`);
//     setStudentClass(res.data);

//     if (res.data?.teacherId) {
//       loadTeacher(res.data.teacherId);
//     }
//   }

//   async function loadTeacher(teacherId: string) {
//     const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
//     setTeacher(res.data);
//   }

//   async function loadMarks() {
//     const res = await api.get(`/marks/byStudent/${studentId}`);
//     setMarks(res.data || []);
//   }

//   async function loadTimetable() {
//     const res = await api.get(`/timetable/byStudent/${studentId}`);
//     setTimetable(res.data || []);
//   }

//   async function loadAttendance(studentId: string) {
//     const res = await api.get(`/attendance/summary/${studentId}`);
//     setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
//   }

//   async function loadFees() {
//     const res = await api.get(`/fees/byStudent/${studentId}`);
//     setFees(res.data || []);
//   }

//   async function loadTodayMood() {
//     const res = await api.get(`/feedback/student/${studentId}/today`);
//     setTodayMood(res.data);
//   }

//   async function loadOverallMood() {
//     const res = await api.get(`/feedback/student/${studentId}/overall`);
//     setOverallMood(res.data);
//   }

//   // ================= DERIVED VALUES =================

//   const avgMarks = marks.length
//     ? Math.round(
//         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
//           marks.length
//       )
//     : 0;

//   const todaysClasses = timetable.filter((t) => t.day === today);

//   const pendingFees = fees.filter((f) => f.status !== "paid").length;

//   const attendanceChart = [
//     { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
//     { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
//     { name: "Not Marked", value: attendance.totalNotMarked, color: "#fb923c" },
//   ];

//   const todayMoodChart =
//     todayMood?.total > 0
//       ? [
//           { name: "Happy", value: todayMood.happy, color: "#22c55e" },
//           { name: "Angry", value: todayMood.angry, color: "#ef4444" },
//         ]
//       : [];

//   const overallMoodChart =
//     overallMood?.total > 0
//       ? [
//           { name: "Happy", value: overallMood.happy, color: "#22c55e" },
//           { name: "Angry", value: overallMood.angry, color: "#ef4444" },
//         ]
//       : [];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 p-3 sm:p-4 md:p-6">
//       <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
//         {/* OFFICIAL HEADER */}
//         {student && (
//           <Card className="border-t-4 border-t-blue-600 shadow-lg">
//             <CardContent className="p-4 sm:pt-6">
//               <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
//                 <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
//                   <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-blue-100 shadow-md flex-shrink-0">
//                     <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xl sm:text-2xl font-bold">
//                       {student.name?.slice(0, 2).toUpperCase()}
//                     </AvatarFallback>
//                   </Avatar>

//                   <div className="space-y-2 text-center sm:text-left">
//                     <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
//                       <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
//                         {student.name}
//                       </h1>
//                       <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold flex items-center gap-1">
//                         <GraduationCap className="w-3 h-3" />
//                         Student
//                       </span>
//                     </div>

//                     <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-6 text-xs sm:text-sm text-gray-600">
//                       <div className="flex items-center gap-2">
//                         <Award className="w-4 h-4 flex-shrink-0" />
//                         <span className="font-semibold">Roll No:</span>
//                         <span>{student.rollNumber}</span>
//                       </div>
//                       {studentClass && (
//                         <div className="flex items-center gap-2">
//                           <span className="font-semibold">Class:</span>
//                           <span>
//                             {studentClass.className} - {studentClass.section}
//                           </span>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="text-center sm:text-right text-xs sm:text-sm text-gray-500">
//                   <div className="font-semibold text-gray-700">
//                     Academic Year
//                   </div>
//                   <div>{studentClass?.year || "2024-2025"}</div>
//                   <div className="mt-3 space-y-1">
//                     <div className="font-semibold text-gray-700">
//                       Today's Attendance
//                     </div>

//                     <div className="text-gray-700">
//                       Morning: {getEmojiStatus(todayAttendance?.morning)}
//                     </div>

//                     <div className="text-gray-700">
//                       Afternoon: {getEmojiStatus(todayAttendance?.afternoon)}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         )}

//         {/* PERFORMANCE METRICS */}
//         <div>
//           <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
//             <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
//             Performance Overview
//           </h2>

//           <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
//             <StatCard
//               title="Attendance Rate"
//               value={`${attendance.attendancePercentage}%`}
//               icon={CheckCircle}
//               variant="student"
//             />

//             <StatCard
//               title="Average Score"
//               value={`${avgMarks}%`}
//               icon={FileText}
//               variant="student"
//             />

//             <StatCard
//               title="Today's Classes"
//               value={todaysClasses.length}
//               icon={Calendar}
//               variant="student"
//             />

//             <StatCard
//               title="Fee Status"
//               value={pendingFees === 0 ? "Cleared" : `${pendingFees} Pending`}
//               icon={CreditCard}
//               variant="student"
//             />
//           </div>
//         </div>

//         {/* CLASS + TEACHER INFO */}
//         {studentClass && (
//           <div>
//             <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
//               <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
//               Class Information
//             </h2>

//             <Card className="shadow-md">
//               <CardContent className="p-4 sm:pt-6">
//                 <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
//                   <div className="space-y-3">
//                     <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b pb-2">
//                       Class Details
//                     </h3>
//                     <div className="space-y-2 text-xs sm:text-sm">
//                       <div className="flex justify-between py-1">
//                         <span className="text-gray-600">Class Name:</span>
//                         <span className="font-semibold text-gray-900">
//                           {studentClass.className}
//                         </span>
//                       </div>
//                       <div className="flex justify-between py-1">
//                         <span className="text-gray-600">Section:</span>
//                         <span className="font-semibold text-gray-900">
//                           {studentClass.section}
//                         </span>
//                       </div>
//                       <div className="flex justify-between py-1">
//                         <span className="text-gray-600">Academic Year:</span>
//                         <span className="font-semibold text-gray-900">
//                           {studentClass.year}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   {teacher && (
//                     <div className="space-y-3">
//                       <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b pb-2">
//                         Class Teacher
//                       </h3>
//                       <div className="space-y-2 text-xs sm:text-sm">
//                         <div className="flex items-start gap-2">
//                           <User className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
//                           <div className="flex-1 min-w-0">
//                             <div className="text-gray-600">Name</div>
//                             <div className="font-semibold text-gray-900 truncate">
//                               {teacher.name}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <Mail className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
//                           <div className="flex-1 min-w-0">
//                             <div className="text-gray-600">Email</div>
//                             <div className="font-semibold text-gray-900 break-all text-xs">
//                               {teacher.email}
//                             </div>
//                           </div>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <Phone className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
//                           <div className="flex-1 min-w-0">
//                             <div className="text-gray-600">Phone</div>
//                             <div className="font-semibold text-gray-900">
//                               {teacher.phone}
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         )}

//         {/* ================= ANALYTICS CHARTS ================= */}
//         <div>
//           <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
//             <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
//             Analytics Dashboard
//           </h2>

//           <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
//             {/* Attendance */}
//             <Card className="shadow-md">
//               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
//                 <CardTitle className="text-sm sm:text-base font-semibold">
//                   Attendance Overview
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
//                 <div className="h-44 sm:h-52">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Tooltip />
//                       <Pie
//                         data={attendanceChart}
//                         innerRadius={45}
//                         outerRadius={70}
//                         dataKey="value"
//                         labelLine={false}
//                         label={renderLabel}
//                         animationDuration={800}
//                       >
//                         {attendanceChart.map((e, i) => (
//                           <Cell key={i} fill={e.color} />
//                         ))}
//                       </Pie>
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>

//                 <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
//                   {attendanceChart.map((e) => (
//                     <LegendLabel key={e.name} {...e} />
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Today Mood */}
//             <Card className="shadow-md">
//               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
//                 <CardTitle className="text-sm sm:text-base font-semibold">
//                   Today's Mood
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
//                 <div className="h-44 sm:h-52">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Tooltip />
//                       <Pie
//                         data={todayMoodChart}
//                         innerRadius={45}
//                         outerRadius={70}
//                         dataKey="value"
//                         labelLine={false}
//                         label={renderLabel}
//                         animationDuration={800}
//                       >
//                         {todayMoodChart.map((e, i) => (
//                           <Cell key={i} fill={e.color} />
//                         ))}
//                       </Pie>
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>

//                 <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
//                   {todayMoodChart.map((e) => (
//                     <LegendLabel key={e.name} {...e} />
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Overall Mood */}
//             <Card className="shadow-md">
//               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
//                 <CardTitle className="text-sm sm:text-base font-semibold">
//                   Overall Mood
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
//                 <div className="h-44 sm:h-52">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Tooltip />
//                       <Pie
//                         data={overallMoodChart}
//                         innerRadius={45}
//                         outerRadius={70}
//                         dataKey="value"
//                         labelLine={false}
//                         label={renderLabel}
//                         animationDuration={800}
//                       >
//                         {overallMoodChart.map((e, i) => (
//                           <Cell key={i} fill={e.color} />
//                         ))}
//                       </Pie>
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>

//                 <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
//                   {overallMoodChart.map((e) => (
//                     <LegendLabel key={e.name} {...e} />
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>

//         {/* ================= TIMETABLE + MARKS ================= */}
//         <div>
//           <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
//             <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
//             Academic Records
//           </h2>

//           <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
//             {/* Timetable */}
//             <Card className="shadow-md">
//               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
//                 <CardTitle className="text-sm sm:text-base font-semibold flex items-center gap-2">
//                   <Calendar className="w-4 h-4 flex-shrink-0" />
//                   <span className="truncate">Today's Schedule ({today})</span>
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="p-3 sm:pt-4">
//                 <div className="space-y-2">
//                   {todaysClasses.length > 0 ? (
//                     todaysClasses.map((c, index) => (
//                       <div
//                         key={c._id}
//                         className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-transparent hover:border-blue-200 transition-colors"
//                       >
//                         <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
//                           <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
//                             {index + 1}
//                           </div>
//                           <span className="font-semibold text-gray-900 text-sm sm:text-base truncate">
//                             {c.subject}
//                           </span>
//                         </div>
//                         <span className="text-xs sm:text-sm text-gray-600 font-medium ml-2 flex-shrink-0">
//                           {c.time}
//                         </span>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="text-center py-8 text-gray-500 text-sm">
//                       No classes scheduled for today
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Marks */}
//             <Card className="shadow-md">
//               <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
//                 <CardTitle className="text-sm sm:text-base font-semibold flex items-center gap-2">
//                   <Award className="w-4 h-4 flex-shrink-0" />
//                   <span className="truncate">Recent Assessment Results</span>
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="p-3 sm:pt-4">
//                 <div className="space-y-2">
//                   {marks.slice(0, 6).length > 0 ? (
//                     marks.slice(0, 6).map((m) => (
//                       <div
//                         key={m._id}
//                         className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg border hover:border-gray-300 transition-colors"
//                       >
//                         <span className="font-medium text-gray-900 text-sm sm:text-base truncate flex-1 min-w-0 mr-2">
//                           {m.subject}
//                         </span>
//                         <span className="font-bold text-sm sm:text-base px-2.5 sm:px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded flex-shrink-0">
//                           {m.grade}
//                         </span>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="text-center py-8 text-gray-500 text-sm">
//                       No assessment results available
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useMemo, useRef, useState } from "react";
import api from "@/api/api";

import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import {
  Calendar,
  CheckCircle,
  FileText,
  CreditCard,
  User,
  GraduationCap,
  Mail,
  Phone,
  Award,
  Loader2,
} from "lucide-react";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// ---------- SAFE TEXT TRUNCATE ----------
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

// ---------- % LABEL (CENTERED, BLACK, CLEAN) ----------
const renderLabel = (props: any) => {
  const { cx, cy, midAngle, innerRadius, outerRadius, percent } = props;

  // avoid clutter for very small slices / empty data
  if (!percent || percent <= 0.03) return null;

  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.42;

  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#000"
      textAnchor="middle"
      dominantBaseline="central"
      style={{ fontSize: 12, fontWeight: 600 }}
    >
      {`${Math.round(percent * 100)}%`}
    </text>
  );
};

// ---------- LEGEND BELOW CHART ----------
const LegendLabel = ({ name, value, color }: any) => (
  <div className="flex items-center gap-2 text-xs sm:text-sm">
    <div
      className="w-3 h-3 rounded-sm flex-shrink-0"
      style={{ background: color }}
    />
    <span className="font-medium text-gray-700">{truncateText(name, 12)}</span>
    <span className="text-gray-500 text-xs">({value})</span>
  </div>
);

export default function StudentDashboard() {
  const studentId = localStorage.getItem("studentId");

  const [student, setStudent] = useState<any>(null);
  const [studentClass, setStudentClass] = useState<any>(null);
  const [teacher, setTeacher] = useState<any>(null);
  const [todayAttendance, setTodayAttendance] = useState<any>(null);
  const [marks, setMarks] = useState<any[]>([]);
  const [timetable, setTimetable] = useState<any[]>([]);
  const [attendance, setAttendance] = useState({
    totalPresent: 0,
    totalAbsent: 0,
    totalDays: 0,
    attendancePercentage: 0,
    totalNotMarked: 0,
  });

  const [fees, setFees] = useState<any[]>([]);
  const [todayMood, setTodayMood] = useState<any>(null);
  const [overallMood, setOverallMood] = useState<any>(null);

  const [pageLoading, setPageLoading] = useState(true);

  // prevent double calls (React strict mode / fast refresh)
  const didLoadRef = useRef(false);

  const today = new Date().toLocaleString("en-US", { weekday: "long" });

  // ================= LOAD DATA =================
  useEffect(() => {
    if (!studentId) {
      setPageLoading(false);
      return;
    }

    if (didLoadRef.current) return;
    didLoadRef.current = true;

    (async () => {
      try {
        setPageLoading(true);
        await Promise.allSettled([
          loadProfile(),
          loadMarks(),
          loadFees(),
          loadTodayMood(),
          loadOverallMood(),
          loadTodayAttendance(),
        ]);
      } finally {
        setPageLoading(false);
      }
    })();
  }, [studentId]);

  async function loadTodayAttendance() {
    try {
      const res = await api.get(`/attendance/today/${studentId}`);
      setTodayAttendance(res.data?.data || null);
    } catch (err) {
      console.log(err);
    }
  }

  const getEmojiStatus = (status?: string) => {
    if (status === "present") return "🙂 Present";
    if (status === "absent") return "❌ Absent";
    return "⏳ Not Marked";
  };

  async function loadProfile() {
    const res = await api.get(`/students/byStudentId/${studentId}`);
    setStudent(res.data);

    loadTimetable();
    loadAttendance(res.data._id);
    loadClass(res.data.classId);
  }

  async function loadClass(classId: string) {
    const res = await api.get(`/classes/${classId}`);
    setStudentClass(res.data);
    console.log(res.data)
    console.log(classId)

    if (res.data?.teacherId) {
      loadTeacher(res.data.teacherId);
    }
  }

  async function loadTeacher(teacherId: string) {
    const res = await api.get(`/teachers/byTeacherId/${teacherId}`);
    setTeacher(res.data);
  }

  async function loadMarks() {
    const res = await api.get(`/marks/byStudent/${studentId}`);
    setMarks(res.data || []);
  }

  async function loadTimetable() {
    const res = await api.get(`/timetable/byStudent/${studentId}`);
    setTimetable(res.data || []);
  }

  async function loadAttendance(studentId: string) {
    const res = await api.get(`/attendance/summary/${studentId}`);
    setAttendance(res.data || { totalPresent: 0, totalAbsent: 0 });
  }

  async function loadFees() {
    const res = await api.get(`/fees/byStudent/${studentId}`);
    setFees(res.data || []);
  }

  async function loadTodayMood() {
    const res = await api.get(`/feedback/student/${studentId}/today`);
    setTodayMood(res.data);
  }

  async function loadOverallMood() {
    const res = await api.get(`/feedback/student/${studentId}/overall`);
    setOverallMood(res.data);
  }

  // ================= DERIVED VALUES =================
  const avgMarks = useMemo(() => {
    return marks.length
      ? Math.round(
          marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
            marks.length
        )
      : 0;
  }, [marks]);

  const todaysClasses = useMemo(() => {
    return timetable.filter((t) => t.day === today);
  }, [timetable, today]);

  const pendingFees = useMemo(() => {
    return fees.filter((f) => f.status !== "paid").length;
  }, [fees]);

  const attendanceChart = useMemo(
    () => [
      { name: "Present", value: attendance.totalPresent, color: "#22c55e" },
      { name: "Absent", value: attendance.totalAbsent, color: "#ef4444" },
      {
        name: "Not Marked",
        value: attendance.totalNotMarked,
        color: "#fb923c",
      },
    ],
    [attendance.totalPresent, attendance.totalAbsent, attendance.totalNotMarked]
  );

  const todayMoodChart =
    todayMood?.total > 0
      ? [
          { name: "Happy", value: todayMood.happy, color: "#22c55e" },
          { name: "Angry", value: todayMood.angry, color: "#ef4444" },
        ]
      : [];

  const overallMoodChart =
    overallMood?.total > 0
      ? [
          { name: "Happy", value: overallMood.happy, color: "#22c55e" },
          { name: "Angry", value: overallMood.angry, color: "#ef4444" },
        ]
      : [];

  // ================= UI STATES =================
  if (pageLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!studentId) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg font-semibold text-gray-900">Student not found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Please login again to view dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* OFFICIAL HEADER */}
        {student && (
          <Card className="border-t-4 border-t-blue-600 shadow-lg">
            <CardContent className="p-4 sm:pt-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                  <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-blue-100 shadow-md flex-shrink-0">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xl sm:text-2xl font-bold">
                      {truncateText(student.name?.slice(0, 2).toUpperCase(), 2)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="space-y-2 text-center sm:text-left min-w-0">
                    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight truncate max-w-[90vw] sm:max-w-[520px]">
                        {student.name}
                      </h1>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold flex items-center gap-1 flex-shrink-0">
                        <GraduationCap className="w-3 h-3" />
                        Student
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-6 text-xs sm:text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 flex-shrink-0" />
                        <span className="font-semibold">Roll No:</span>
                        <span className="truncate max-w-[180px]">
                          {truncateText(student.rollNumber, 18)}
                        </span>
                      </div>

                      {studentClass && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Class:</span>
                          <span className="truncate max-w-[200px]">
                            {truncateText(
                              `${studentClass.className} - ${studentClass.section}`,
                              22
                            )}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-center sm:text-right text-xs sm:text-sm text-gray-500">
                  <div className="font-semibold text-gray-700">
                    Academic Year
                  </div>
                  <div>{studentClass?.year || "2024-2025"}</div>

                  <div className="mt-3 space-y-1">
                    <div className="font-semibold text-gray-700">
                      Today's Attendance
                    </div>

                    <div className="text-gray-700">
                      Morning: {getEmojiStatus(todayAttendance?.morning)}
                    </div>

                    <div className="text-gray-700">
                      Afternoon: {getEmojiStatus(todayAttendance?.afternoon)}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* PERFORMANCE METRICS */}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
            <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
            Performance Overview
          </h2>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Attendance"
              value={`${attendance.attendancePercentage}%`}
              icon={CheckCircle}
              variant="student"
            />

            <StatCard
              title="Average Acadamic %"
              value={`${avgMarks}%`}
              icon={FileText}
              variant="student"
            />

            <StatCard
              title="Today's Classes"
              value={todaysClasses.length}
              icon={Calendar}
              variant="student"
            />

            <StatCard
              title="Fee Status"
              value={pendingFees === 0 ? "Cleared" : `${pendingFees} Pending`}
              icon={CreditCard}
              variant="student"
            />
          </div>
        </div>

        {/* CLASS + TEACHER INFO */}
        {studentClass && (
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
              <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
              Class Information
            </h2>

            <Card className="shadow-md">
              <CardContent className="p-4 sm:pt-6">
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b pb-2">
                      Class Details
                    </h3>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex justify-between py-1 gap-3">
                        <span className="text-gray-600">Class Name:</span>
                        <span className="font-semibold text-gray-900 truncate max-w-[55%] text-right">
                          {studentClass.className}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 gap-3">
                        <span className="text-gray-600">Section:</span>
                        <span className="font-semibold text-gray-900 truncate max-w-[55%] text-right">
                          {studentClass.section}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 gap-3">
                        <span className="text-gray-600">Academic Year:</span>
                        <span className="font-semibold text-gray-900 truncate max-w-[55%] text-right">
                          {studentClass.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  {teacher && (
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base border-b pb-2">
                        Class Teacher
                      </h3>
                      <div className="space-y-2 text-xs sm:text-sm">
                        <div className="flex items-start gap-2">
                          <User className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-gray-600">Name</div>
                            <div
                              className="font-semibold text-gray-900 truncate"
                              title={teacher.name}
                            >
                              {teacher.name}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Mail className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-gray-600">Email</div>
                            <div
                              className="font-semibold text-gray-900 break-all text-xs"
                              title={teacher.email}
                            >
                              {truncateText(teacher.email, 32)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-gray-600">Phone</div>
                            <div
                              className="font-semibold text-gray-900 truncate"
                              title={teacher.phone}
                            >
                              {truncateText(teacher.phone, 16)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ================= ANALYTICS CHARTS ================= */}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
            <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
            Analytics Dashboard
          </h2>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
            {/* Attendance */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
                <CardTitle className="text-sm sm:text-base font-semibold">
                  Attendance Overview
                </CardTitle>
              </CardHeader>

              <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
                <div className="h-44 sm:h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip />
                      <Pie
                        data={attendanceChart}
                        innerRadius={45}
                        outerRadius={70}
                        dataKey="value"
                        labelLine={false}
                        label={renderLabel}
                        animationDuration={800}
                      >
                        {attendanceChart.map((e, i) => (
                          <Cell key={i} fill={e.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
                  {attendanceChart.map((e) => (
                    <LegendLabel key={e.name} {...e} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Today Mood */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
                <CardTitle className="text-sm sm:text-base font-semibold">
                  Today's satsfaction
                </CardTitle>
              </CardHeader>

              <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
                <div className="h-44 sm:h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip />
                      <Pie
                        data={todayMoodChart}
                        innerRadius={45}
                        outerRadius={70}
                        dataKey="value"
                        labelLine={false}
                        label={renderLabel}
                        animationDuration={800}
                      >
                        {todayMoodChart.map((e, i) => (
                          <Cell key={i} fill={e.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
                  {todayMoodChart.length > 0 ? (
                    todayMoodChart.map((e) => (
                      <LegendLabel key={e.name} {...e} />
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground text-center w-full pt-2">
                      No Satisfaction data for today
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Overall Mood */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
                <CardTitle className="text-sm sm:text-base font-semibold">
                  Overall Satisfaction
                </CardTitle>
              </CardHeader>

              <CardContent className="p-4 sm:pt-6 space-y-3 sm:space-y-4">
                <div className="h-44 sm:h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Tooltip />
                      <Pie
                        data={overallMoodChart}
                        innerRadius={45}
                        outerRadius={70}
                        dataKey="value"
                        labelLine={false}
                        label={renderLabel}
                        animationDuration={800}
                      >
                        {overallMoodChart.map((e, i) => (
                          <Cell key={i} fill={e.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-wrap justify-center gap-2 sm:gap-4 pt-2 border-t">
                  {overallMoodChart.length > 0 ? (
                    overallMoodChart.map((e) => (
                      <LegendLabel key={e.name} {...e} />
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground text-center w-full pt-2">
                      No overall Satisfaction data available
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ================= TIMETABLE + MARKS ================= */}
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
            <div className="h-1 w-6 sm:w-8 bg-blue-600 rounded"></div>
            Academic Records
          </h2>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            {/* Timetable */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
                <CardTitle className="text-sm sm:text-base font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">Today's Schedule ({today})</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-3 sm:pt-4">
                <div className="space-y-2">
                  {todaysClasses.length > 0 ? (
                    todaysClasses.map((c, index) => (
                      <div
                        key={c._id}
                        className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50 to-transparent hover:border-blue-200 transition-colors"
                      >
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <span
                            className="font-semibold text-gray-900 text-sm sm:text-base truncate"
                            title={c.subject}
                          >
                            {truncateText(c.subject, 24)}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm text-gray-600 font-medium ml-2 flex-shrink-0">
                          {truncateText(c.time, 18)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500 text-sm">
                      No classes scheduled for today
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Marks */}
            <Card className="shadow-md">
              <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-slate-100 p-4">
                <CardTitle className="text-sm sm:text-base font-semibold flex items-center gap-2">
                  <Award className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">Recent Assessment Results</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-3 sm:pt-4">
                <div className="space-y-2">
                  {marks.slice(0, 6).length > 0 ? (
                    marks.slice(0, 6).map((m) => (
                      <div
                        key={m._id}
                        className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg border hover:border-gray-300 transition-colors"
                      >
                        <span
                          className="font-medium text-gray-900 text-sm sm:text-base truncate flex-1 min-w-0 mr-2"
                          title={m.subject}
                        >
                          {truncateText(m.subject, 26)}
                        </span>

                        <span className="font-bold text-sm sm:text-base px-2.5 sm:px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded flex-shrink-0">
                          {truncateText(m.grade, 6)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500 text-sm">
                      No assessment results available
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
