// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Download, FileText, Users, CheckCircle, CreditCard } from 'lucide-react';
// import { mockStudents, mockAttendance, mockMarks, mockFees, mockClasses } from '@/mock/data';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from 'recharts';
// import { useState } from 'react';

// const attendanceTrend = [
//   { month: 'Jan', present: 92, absent: 8 },
//   { month: 'Feb', present: 88, absent: 12 },
//   { month: 'Mar', present: 95, absent: 5 },
//   { month: 'Apr', present: 90, absent: 10 },
//   { month: 'May', present: 93, absent: 7 },
//   { month: 'Jun', present: 91, absent: 9 },
// ];

// const marksDistribution = [
//   { grade: 'A+', count: 15 }, { grade: 'A', count: 25 }, { grade: 'B+', count: 30 },
//   { grade: 'B', count: 20 }, { grade: 'C', count: 8 }, { grade: 'D', count: 2 },
// ];

// const feeCollection = [
//   { name: 'Collected', value: 75, color: 'hsl(142, 71%, 45%)' },
//   { name: 'Pending', value: 25, color: 'hsl(38, 92%, 50%)' },
// ];

// export default function StaffReports() {
//   const [selectedClass, setSelectedClass] = useState('all');

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Reports</h1>
//           <p className="text-muted-foreground mt-1">Analytics and reports</p>
//         </div>
//         <div className="flex gap-3">
//           <Select value={selectedClass} onValueChange={setSelectedClass}>
//             <SelectTrigger className="w-40"><SelectValue placeholder="All Classes" /></SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Classes</SelectItem>
//               {mockClasses.map(c => <SelectItem key={c.id} value={c.id}>{c.name} - {c.section}</SelectItem>)}
//             </SelectContent>
//           </Select>
//           <Button><Download className="mr-2 h-4 w-4" />Export All</Button>
//         </div>
//       </div>

//       <div className="grid gap-4 md:grid-cols-4">
//         <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><div className="p-3 rounded-full bg-staff/10"><Users className="h-6 w-6 text-staff" /></div><div><p className="text-sm text-muted-foreground">Students</p><p className="text-2xl font-bold">{mockStudents.length}</p></div></div></CardContent></Card>
//         <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><div className="p-3 rounded-full bg-teacher/10"><CheckCircle className="h-6 w-6 text-teacher" /></div><div><p className="text-sm text-muted-foreground">Avg Attendance</p><p className="text-2xl font-bold">92%</p></div></div></CardContent></Card>
//         <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><div className="p-3 rounded-full bg-student/10"><FileText className="h-6 w-6 text-student" /></div><div><p className="text-sm text-muted-foreground">Avg Marks</p><p className="text-2xl font-bold">78%</p></div></div></CardContent></Card>
//         <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><div className="p-3 rounded-full bg-admin/10"><CreditCard className="h-6 w-6 text-admin" /></div><div><p className="text-sm text-muted-foreground">Fee Collection</p><p className="text-2xl font-bold">75%</p></div></div></CardContent></Card>
//       </div>

//       <Tabs defaultValue="attendance" className="space-y-4">
//         <TabsList>
//           <TabsTrigger value="attendance">Attendance</TabsTrigger>
//           <TabsTrigger value="marks">Marks</TabsTrigger>
//           <TabsTrigger value="fees">Fees</TabsTrigger>
//         </TabsList>

//         <TabsContent value="attendance">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Attendance Trend</CardTitle>
//               <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Export</Button>
//             </CardHeader>
//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={attendanceTrend}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="month" />
//                     <YAxis domain={[0, 100]} />
//                     <Tooltip />
//                     <Legend />
//                     <Line type="monotone" dataKey="present" stroke="hsl(142, 71%, 45%)" strokeWidth={2} name="Present %" />
//                     <Line type="monotone" dataKey="absent" stroke="hsl(0, 84%, 60%)" strokeWidth={2} name="Absent %" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="marks">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Grade Distribution</CardTitle>
//               <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Export</Button>
//             </CardHeader>
//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={marksDistribution}>
//                     <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                     <XAxis dataKey="grade" />
//                     <YAxis />
//                     <Tooltip />
//                     <Bar dataKey="count" fill="hsl(271, 81%, 56%)" name="Students" radius={[4, 4, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="fees">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Fee Collection Status</CardTitle>
//               <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Export</Button>
//             </CardHeader>
//             <CardContent>
//               <div className="h-80 flex items-center justify-center">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie data={feeCollection} cx="50%" cy="50%" innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
//                       {feeCollection.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
//                     </Pie>
//                     <Tooltip />
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// }




// import { useEffect, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Download, FileText, Users, CheckCircle, CreditCard } from 'lucide-react';
// import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from 'recharts';
// import api from "@/api/api";

// export default function StaffReports() {

//   const [selectedClass, setSelectedClass] = useState("all");
//   const schoolId = localStorage.getItem("schoolid");

//   // ---------- DATA STATE ----------
//   const [classes, setClasses] = useState([]);
//   const [stats, setStats] = useState({
//     totalStudents: 0,
//     avgAttendance: 0,
//     avgMarks: 0,
//     feeCollection: 0
//   });

//   const [attendanceTrend, setAttendanceTrend] = useState([]);
//   const [marksDistribution, setMarksDistribution] = useState([]);
//   const [feeCollection, setFeeCollection] = useState([]);

//   const [loading, setLoading] = useState(true);

//   // ---------- LOAD CLASSES ----------
//   useEffect(() => {
//     async function loadClasses() {
//       try {
//         const res = await api.get(`/classes/BySchool/${schoolId}`);
//         setClasses(res.data);
//       } catch (e) {
//         console.error("Failed loading classes", e);
//       }
//     }
//     loadClasses();
//   }, []);

//   // ---------- LOAD REPORT DATA ----------
//   useEffect(() => {
//     async function loadReports() {
//       try {
//         setLoading(true);

//         const query = selectedClass === "all" ? "" : `?classId=${selectedClass}`;

//         const [
//           statsRes,
//           attendanceRes,
//           marksRes,
//           feeRes
//         ] = await Promise.all([
//           api.get(`/reports/stats${query}`),
//           api.get(`/reports/attendance-trend${query}`),
//           api.get(`/reports/marks-distribution${query}`),
//           api.get(`/reports/fee-collection${query}`)
//         ]);

//         setStats(statsRes.data);
//         setAttendanceTrend(attendanceRes.data);
//         setMarksDistribution(marksRes.data);

//         setFeeCollection([
//           { name: "Collected", value: feeRes.data.collected, color: "hsl(142, 71%, 45%)" },
//           { name: "Pending", value: feeRes.data.pending, color: "hsl(38, 92%, 50%)" },
//         ]);

//       } catch (e) {
//         console.error("Failed loading reports", e);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadReports();
//   }, [selectedClass]);

//   if (loading) return <p className="p-4">Loading reports…</p>;

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Reports</h1>
//           <p className="text-muted-foreground mt-1">Analytics and reports</p>
//         </div>

//         <div className="flex gap-3">
//           <Select value={selectedClass} onValueChange={setSelectedClass}>
//             <SelectTrigger className="w-40">
//               <SelectValue placeholder="All Classes" />
//             </SelectTrigger>

//             <SelectContent>
//               <SelectItem value="all">All Classes</SelectItem>
//               {classes.map(c => (
//                 <SelectItem key={c._id} value={c._id}>
//                   {c.className} - {c.section}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           <Button>
//             <Download className="mr-2 h-4 w-4" />
//             Export All
//           </Button>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-4">
//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-4">
//               <div className="p-3 rounded-full bg-staff/10">
//                 <Users className="h-6 w-6 text-staff" />
//               </div>
//               <div>
//                 <p className="text-sm text-muted-foreground">Students</p>
//                 <p className="text-2xl font-bold">{stats.totalStudents}</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-4">
//               <div className="p-3 rounded-full bg-teacher/10">
//                 <CheckCircle className="h-6 w-6 text-teacher" />
//               </div>
//               <div>
//                 <p className="text-sm text-muted-foreground">Avg Attendance</p>
//                 <p className="text-2xl font-bold">{stats.avgAttendance}%</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-4">
//               <div className="p-3 rounded-full bg-student/10">
//                 <FileText className="h-6 w-6 text-student" />
//               </div>
//               <div>
//                 <p className="text-sm text-muted-foreground">Avg Marks</p>
//                 <p className="text-2xl font-bold">{stats.avgMarks}%</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center gap-4">
//               <div className="p-3 rounded-full bg-admin/10">
//                 <CreditCard className="h-6 w-6 text-admin" />
//               </div>
//               <div>
//                 <p className="text-sm text-muted-foreground">Fee Collection</p>
//                 <p className="text-2xl font-bold">{stats.feeCollection}%</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* TABS */}
//       <Tabs defaultValue="attendance" className="space-y-4">

//         {/* ATTENDANCE */}
//         <TabsList>
//           <TabsTrigger value="attendance">Attendance</TabsTrigger>
//           <TabsTrigger value="marks">Marks</TabsTrigger>
//           <TabsTrigger value="fees">Fees</TabsTrigger>
//         </TabsList>

//         <TabsContent value="attendance">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Attendance Trend</CardTitle>
//             </CardHeader>

//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={attendanceTrend}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="month" />
//                     <YAxis domain={[0,100]} />
//                     <Tooltip />
//                     <Legend />
//                     <Line dataKey="present" stroke="hsl(142, 71%, 45%)" name="Present %" />
//                     <Line dataKey="absent" stroke="hsl(0, 84%, 60%)" name="Absent %" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* MARKS */}
//         <TabsContent value="marks">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Grade Distribution</CardTitle>
//             </CardHeader>

//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={marksDistribution}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="grade" />
//                     <YAxis />
//                     <Tooltip />
//                     <Bar dataKey="count" fill="hsl(271, 81%, 56%)" radius={[4,4,0,0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* FEES */}
//         <TabsContent value="fees">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <CardTitle>Fee Collection Status</CardTitle>
//             </CardHeader>

//             <CardContent>
//               <div className="h-80">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <PieChart>
//                     <Pie
//                       data={feeCollection}
//                       cx="50%"
//                       cy="50%"
//                       innerRadius={80}
//                       outerRadius={120}
//                       paddingAngle={5}
//                       dataKey="value"
//                       label={({ name, value }) => `${name}: ${value}%`}
//                     >
//                       {feeCollection.map((e, i) => (
//                         <Cell key={i} fill={e.color} />
//                       ))}
//                     </Pie>
//                     <Legend />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//       </Tabs>
//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, FileText, Users, CheckCircle, CreditCard } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import api from "@/api/api";

export default function StaffReports() {
  const schoolId = localStorage.getItem("schoolid");
  const [selectedClass, setSelectedClass] = useState("all");

  // ---------- DATA STATE ----------
  const [classes, setClasses] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalStudents: 0,
    avgAttendance: 0,
    avgMarks: 0,
    feeCollection: 0, // keep number safe
  });

  const [attendanceTrend, setAttendanceTrend] = useState<any[]>([]);
  const [marksDistribution, setMarksDistribution] = useState<any[]>([]);
  const [feeCollection, setFeeCollection] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  // ---------- UI HELPERS ----------
  const truncate = (text?: string, len = 18) =>
    text && text.length > len ? text.substring(0, len) + "..." : text;

  // ---------- LOAD CLASSES ----------
  useEffect(() => {
    if (!schoolId) return;

    async function loadClasses() {
      try {
        const res = await api.get(`/classes/BySchool/${schoolId}`);
        const data = res.data?.classes || res.data || [];
        setClasses(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed loading classes", e);
        setClasses([]);
      }
    }

    loadClasses();
  }, [schoolId]);

  // ---------- LOAD REPORT DATA ----------
  useEffect(() => {
    if (!schoolId) return;

    async function loadReports() {
      try {
        setLoading(true);

        const query = selectedClass === "all" ? "" : `?classId=${selectedClass}`;

        const [statsRes, attendanceRes, marksRes, feeRes] = await Promise.all([
          api.get(`/reports/stats${query}`),
          api.get(`/reports/attendance-trend${query}`),
          api.get(`/reports/marks-distribution${query}`),
          api.get(`/reports/fee-collection${query}`),
        ]);

        setStats(statsRes.data || stats);

        setAttendanceTrend(Array.isArray(attendanceRes.data) ? attendanceRes.data : []);
        setMarksDistribution(Array.isArray(marksRes.data) ? marksRes.data : []);

        const collected = feeRes.data?.collected ?? 0;
        const pending = feeRes.data?.pending ?? 0;

        setFeeCollection([
          {
            name: "Collected",
            value: collected,
            color: "hsl(142, 71%, 45%)",
          },
          {
            name: "Pending",
            value: pending,
            color: "hsl(38, 92%, 50%)",
          },
        ]);
      } catch (e) {
        console.error("Failed loading reports", e);
        setAttendanceTrend([]);
        setMarksDistribution([]);
        setFeeCollection([]);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, [selectedClass, schoolId]);

  const isEmptyAttendance = useMemo(() => attendanceTrend.length === 0, [attendanceTrend]);
  const isEmptyMarks = useMemo(() => marksDistribution.length === 0, [marksDistribution]);
  const isEmptyFees = useMemo(() => feeCollection.length === 0, [feeCollection]);

  if (loading) return <p className="p-4 text-muted-foreground">Loading reports…</p>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Reports</h1>
          <p className="text-muted-foreground mt-1">Analytics and reports</p>
        </div>

        <div className="flex gap-3">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="All Classes" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>

              {classes.map((c) => (
                <SelectItem key={c._id} value={c._id}>
                  {truncate(`${c.className} - ${c.section || ""}`, 28)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-staff/10">
                <Users className="h-6 w-6 text-staff" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Students</p>
                <p className="text-2xl font-bold">{stats.totalStudents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-teacher/10">
                <CheckCircle className="h-6 w-6 text-teacher" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Attendance</p>
                <p className="text-2xl font-bold">{stats.avgAttendance}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-student/10">
                <FileText className="h-6 w-6 text-student" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Marks</p>
                <p className="text-2xl font-bold">{stats.avgMarks}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-admin/10">
                <CreditCard className="h-6 w-6 text-admin" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fee Collection</p>
                <p className="text-2xl font-bold">{stats.feeCollection}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TABS */}
      <Tabs defaultValue="attendance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="marks">Marks</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
        </TabsList>

        {/* ATTENDANCE */}
        <TabsContent value="attendance">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Attendance Trend</CardTitle>
            </CardHeader>

            <CardContent>
              {isEmptyAttendance ? (
                <p className="text-sm text-muted-foreground">No attendance data available.</p>
              ) : (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attendanceTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Line
                        dataKey="present"
                        stroke="hsl(142, 71%, 45%)"
                        name="Present %"
                      />
                      <Line
                        dataKey="absent"
                        stroke="hsl(0, 84%, 60%)"
                        name="Absent %"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* MARKS */}
        <TabsContent value="marks">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Grade Distribution</CardTitle>
            </CardHeader>

            <CardContent>
              {isEmptyMarks ? (
                <p className="text-sm text-muted-foreground">No marks data available.</p>
              ) : (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={marksDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="grade" />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="count"
                        fill="hsl(271, 81%, 56%)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* FEES */}
        <TabsContent value="fees">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Fee Collection Status</CardTitle>
            </CardHeader>

            <CardContent>
              {isEmptyFees ? (
                <p className="text-sm text-muted-foreground">No fee data available.</p>
              ) : (
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={feeCollection}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {feeCollection.map((e, i) => (
                          <Cell key={i} fill={e.color} />
                        ))}
                      </Pie>
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
