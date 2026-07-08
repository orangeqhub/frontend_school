// // // // import { useEffect, useState } from "react";
// // // // import axios from "axios";
// // // // import { StatCard } from "@/components/StatCard";
// // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // import { Badge } from "@/components/ui/badge";
// // // // import { FileText, Award, TrendingUp } from "lucide-react";
// // // // import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
// // // // import { toast } from "@/hooks/use-toast";
// // // // import api from "@/api/api";

// // // // const gradeColor: any = {
// // // //   "A+": "bg-success/10 text-success",
// // // //   "A": "bg-success/10 text-success",
// // // //   "B+": "bg-info/10 text-info",
// // // //   "B": "bg-info/10 text-info",
// // // //   "C": "bg-warning/10 text-warning",
// // // //   "D": "bg-destructive/10 text-destructive",
// // // //   "F": "bg-destructive/10 text-destructive"
// // // // };

// // // // export default function StudentMarks() {

// // // //   const studentId = localStorage.getItem("studentId");

// // // //   const [marks, setMarks] = useState<any[]>([]);
// // // //   const [loading, setLoading] = useState(true);

// // // //   // =============================
// // // //   // LOAD MARKS
// // // //   // =============================
// // // //   useEffect(() => {
// // // //     if (!studentId) return;

// // // //     loadMarks();
// // // //   }, [studentId]);


// // // //   async function loadMarks() {
// // // //     try {
// // // //       const res = await api.get(`/marks/byStudent/${studentId}`);
// // // //       setMarks(res.data || []);
// // // //     } catch (err) {
// // // //       toast({ title: "Failed to load marks" });
// // // //     }
// // // //     setLoading(false);
// // // //   }


// // // //   // =============================
// // // //   // CALCULATIONS
// // // //   // =============================
// // // //   const avgMarks = marks.length
// // // //     ? Math.round(
// // // //         marks.reduce((s, m) => s + (m.marks / m.maxMarks * 100), 0) / marks.length
// // // //       )
// // // //     : 0;

// // // //   const bestGrade = marks.length
// // // //     ? marks.sort((a,b)=> (a.grade < b.grade ? -1:1))[0].grade
// // // //     : "-";

// // // //   const chartData = marks.map(m => ({
// // // //     subject: m.subject.slice(0,4),
// // // //     marks: m.marks,
// // // //     max: m.maxMarks
// // // //   }));


// // // //   return (
// // // //     <div className="space-y-6">

// // // //       <div>
// // // //         <h1 className="text-3xl font-bold font-heading">My Marks</h1>
// // // //         <p className="text-muted-foreground mt-1">View your academic performance</p>
// // // //       </div>

// // // //       {/* SUMMARY */}
// // // //       <div className="grid gap-4 md:grid-cols-3">
// // // //         <StatCard title="No Of exams" value={marks.length} icon={FileText} variant="student" />
// // // //         <StatCard title="Average" value={`${avgMarks}%`} icon={TrendingUp} variant="teacher" />
// // // //         <StatCard title="Best Grade" value={bestGrade} icon={Award} variant="staff" />
// // // //       </div>

// // // //       <div className="grid gap-6 lg:grid-cols-2">

// // // //         {/* CHART */}
// // // //         <Card>
// // // //           <CardHeader><CardTitle>Subject-wise Marks</CardTitle></CardHeader>
// // // //           <CardContent>
// // // //             <div className="h-64">
// // // //               <ResponsiveContainer width="100%" height="100%">
// // // //                 <BarChart data={chartData}>
// // // //                   <CartesianGrid strokeDasharray="3 3" />
// // // //                   <XAxis dataKey="subject" />
// // // //                   <YAxis domain={[0, 100]} />
// // // //                   <Tooltip />
// // // //                   <Bar dataKey="marks" fill="hsl(217, 91%, 60%)" radius={[4,4,0,0]} />
// // // //                 </BarChart>
// // // //               </ResponsiveContainer>
// // // //             </div>
// // // //           </CardContent>
// // // //         </Card>

// // // //         {/* DETAIL LIST */}
// // // //         <Card>
// // // //           <CardHeader><CardTitle>Detailed Marks</CardTitle></CardHeader>
// // // //           <CardContent>

// // // //             {marks.length === 0 && <p className="text-center py-6 text-muted-foreground">No marks available</p>}

// // // //             <div className="space-y-3">
// // // //               {marks.map(m => (
// // // //                 <div key={m._id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
// // // //                   <div>
// // // //                     <p className="font-medium">{m.subject}</p>
// // // //                     <p className="text-sm text-muted-foreground">{m.examType}</p>
// // // //                   </div>
// // // //                   <div className="text-right">
// // // //                     <p className="font-bold">{m.marks}/{m.maxMarks}</p>
// // // //                     <Badge className={gradeColor[m.grade]}>{m.grade}</Badge>
// // // //                   </div>
// // // //                 </div>
// // // //               ))}
// // // //             </div>

// // // //           </CardContent>
// // // //         </Card>

// // // //       </div>

// // // //     </div>
// // // //   );
// // // // }


// // // import { useEffect, useState } from "react";
// // // import { StatCard } from "@/components/StatCard";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Badge } from "@/components/ui/badge";
// // // import { FileText, Award, TrendingUp } from "lucide-react";
// // // import {
// // //   BarChart,
// // //   Bar,
// // //   XAxis,
// // //   YAxis,
// // //   CartesianGrid,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // // } from "recharts";
// // // import { toast } from "@/hooks/use-toast";
// // // import api from "@/api/api";

// // // const gradeColor: any = {
// // //   "A+": "bg-success/10 text-success",
// // //   A: "bg-success/10 text-success",
// // //   "B+": "bg-info/10 text-info",
// // //   B: "bg-info/10 text-info",
// // //   C: "bg-warning/10 text-warning",
// // //   D: "bg-destructive/10 text-destructive",
// // //   F: "bg-destructive/10 text-destructive",
// // // };

// // // export default function StudentMarks() {
// // //   const studentId = localStorage.getItem("studentId");

// // //   const [marks, setMarks] = useState<any[]>([]);
// // //   const [loading, setLoading] = useState(true);

// // //   // =============================
// // //   // LOAD MARKS
// // //   // =============================
// // //   useEffect(() => {
// // //     if (!studentId) return;
// // //     loadMarks();
// // //   }, [studentId]);

// // //   async function loadMarks() {
// // //     try {
// // //       const res = await api.get(`/marks/byStudent/${studentId}`);
// // //       setMarks(res.data || []);
// // //     } catch (err) {
// // //       toast({ title: "Failed to load marks" });
// // //     }
// // //     setLoading(false);
// // //   }

// // //   // =============================
// // //   // CALCULATIONS
// // //   // =============================
// // //   const avgMarks = marks.length
// // //     ? Math.round(
// // //         marks.reduce(
// // //           (s, m) => s + (m.marks / m.maxMarks) * 100,
// // //           0
// // //         ) / marks.length
// // //       )
// // //     : 0;

// // //   const bestGrade = marks.length
// // //     ? [...marks].sort((a, b) => (a.grade < b.grade ? -1 : 1))[0].grade
// // //     : "-";

// // //   // =============================
// // //   // GROUPED BAR DATA
// // //   // =============================

// // //   const examTypes = [...new Set(marks.map((m) => m.examType))];

// // //   const chartData = Object.values(
// // //     marks.reduce((acc: any, m: any) => {
// // //       if (!acc[m.subject]) {
// // //         acc[m.subject] = { subject: m.subject };
// // //       }

// // //       acc[m.subject][m.examType] = Math.round(
// // //         (m.marks / m.maxMarks) * 100
// // //       );

// // //       return acc;
// // //     }, {})
// // //   );

// // //   return (
// // //     <div className="space-y-6">
// // //       <div>
// // //         <h1 className="text-3xl font-bold font-heading">My Marks</h1>
// // //         <p className="text-muted-foreground mt-1">
// // //           View your academic performance
// // //         </p>
// // //       </div>

// // //       {/* SUMMARY */}
// // //       <div className="grid gap-4 md:grid-cols-3">
// // //         <StatCard
// // //           title="No Of Exams"
// // //           value={marks.length}
// // //           icon={FileText}
// // //           variant="student"
// // //         />
// // //         <StatCard
// // //           title="Average"
// // //           value={`${avgMarks}%`}
// // //           icon={TrendingUp}
// // //           variant="teacher"
// // //         />
// // //         <StatCard
// // //           title="Best Grade"
// // //           value={bestGrade}
// // //           icon={Award}
// // //           variant="staff"
// // //         />
// // //       </div>

// // //       <div className="grid gap-6 lg:grid-cols-2">
// // //         {/* CHART */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Subject-wise Marks by Exam Type</CardTitle>
// // //           </CardHeader>

// // //           <CardContent>
// // //             <div className="h-64">
// // //               {marks.length === 0 ? (
// // //                 <p className="text-center text-muted-foreground py-6">
// // //                   No marks available
// // //                 </p>
// // //               ) : (
// // //                 <ResponsiveContainer width="100%" height="100%">
// // //                   <BarChart data={chartData}>
// // //                     <CartesianGrid strokeDasharray="3 3" />
// // //                     <XAxis dataKey="subject" />
// // //                     <YAxis domain={[0, 100]} />
// // //                     <Tooltip />

// // //                     {examTypes.map((type) => (
// // //                       <Bar
// // //                         key={type}
// // //                         dataKey={type}
// // //                         radius={[4, 4, 0, 0]}
// // //                       />
// // //                     ))}
// // //                   </BarChart>
// // //                 </ResponsiveContainer>
// // //               )}
// // //             </div>
// // //           </CardContent>
// // //         </Card>

// // //         {/* DETAIL LIST */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Detailed Marks</CardTitle>
// // //           </CardHeader>

// // //           <CardContent>
// // //             {marks.length === 0 && (
// // //               <p className="text-center py-6 text-muted-foreground">
// // //                 No marks available
// // //               </p>
// // //             )}

// // //             <div className="space-y-3">
// // //               {marks.map((m) => (
// // //                 <div
// // //                   key={m._id}
// // //                   className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
// // //                 >
// // //                   <div>
// // //                     <p className="font-medium">{m.subject}</p>
// // //                     <p className="text-sm text-muted-foreground">
// // //                       {m.examType}
// // //                     </p>
// // //                   </div>
// // //                   <div className="text-right">
// // //                     <p className="font-bold">
// // //                       {m.marks}/{m.maxMarks}
// // //                     </p>
// // //                     <Badge className={gradeColor[m.grade]}>
// // //                       {m.grade}
// // //                     </Badge>
// // //                   </div>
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
// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Badge } from "@/components/ui/badge";
// // import { FileText, Award, TrendingUp } from "lucide-react";
// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";
// // import { toast } from "@/hooks/use-toast";
// // import api from "@/api/api";

// // const gradeColor: any = {
// //   "A+": "bg-success/10 text-success",
// //   A: "bg-success/10 text-success",
// //   "B+": "bg-info/10 text-info",
// //   B: "bg-info/10 text-info",
// //   C: "bg-warning/10 text-warning",
// //   D: "bg-destructive/10 text-destructive",
// //   F: "bg-destructive/10 text-destructive",
// // };

// // export default function StudentMarks() {
// //   const studentId = localStorage.getItem("studentId");

// //   const [marks, setMarks] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

// //   // =============================
// //   // LOAD MARKS
// //   // =============================
// //   useEffect(() => {
// //     if (!studentId) return;
// //     loadMarks();
// //   }, [studentId]);

// //   async function loadMarks() {
// //     try {
// //       const res = await api.get(`/marks/byStudent/${studentId}`);
// //       setMarks(res.data || []);
// //     } catch (err) {
// //       toast({ title: "Failed to load marks" });
// //     }
// //     setLoading(false);
// //   }

// //   // =============================
// //   // CALCULATIONS
// //   // =============================
// //   const avgMarks = marks.length
// //     ? Math.round(
// //         marks.reduce(
// //           (s, m) => s + (m.marks / m.maxMarks) * 100,
// //           0
// //         ) / marks.length
// //       )
// //     : 0;

// //   const bestGrade = marks.length
// //     ? [...marks].sort((a, b) => (a.grade < b.grade ? -1 : 1))[0].grade
// //     : "-";

// //   // =============================
// //   // CHART DATA — OVERALL (GROUPED)
// //   // =============================

// //   const examTypes = [...new Set(marks.map((m) => m.examType))];

// //   const chartData = Object.values(
// //     marks.reduce((acc: any, m: any) => {
// //       if (!acc[m.subject]) {
// //         acc[m.subject] = { subject: m.subject };
// //       }

// //       acc[m.subject][m.examType] = Math.round(
// //         (m.marks / m.maxMarks) * 100
// //       );

// //       return acc;
// //     }, {})
// //   );

// //   // =============================
// //   // SUBJECT LIST
// //   // =============================

// //   const subjects = [...new Set(marks.map((m) => m.subject))];

// //   // =============================
// //   // SELECTED SUBJECT DATA
// //   // =============================

// //   const subjectData = selectedSubject
// //     ? marks
// //         .filter((m) => m.subject === selectedSubject)
// //         .map((m) => ({
// //           examType: m.examType,
// //           percent: Math.round((m.marks / m.maxMarks) * 100),
// //         }))
// //     : [];

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h1 className="text-3xl font-bold font-heading">My Marks</h1>
// //         <p className="text-muted-foreground mt-1">
// //           View your academic performance
// //         </p>
// //       </div>

// //       {/* SUMMARY */}
// //       <div className="grid gap-4 md:grid-cols-3">
// //         <StatCard
// //           title="No Of Exams"
// //           value={marks.length}
// //           icon={FileText}
// //           variant="student"
// //         />
// //         <StatCard
// //           title="Average"
// //           value={`${avgMarks}%`}
// //           icon={TrendingUp}
// //           variant="teacher"
// //         />
// //         <StatCard
// //           title="Best Grade"
// //           value={bestGrade}
// //           icon={Award}
// //           variant="staff"
// //         />
// //       </div>

// //       <div className="grid gap-6 lg:grid-cols-2">
// //         {/* OVERALL CHART */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Subject-wise Marks by Exam Type</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             <div className="h-64">
// //               {marks.length === 0 ? (
// //                 <p className="text-center text-muted-foreground py-6">
// //                   No marks available
// //                 </p>
// //               ) : (
// //                 <ResponsiveContainer width="100%" height="100%">
// //                   <BarChart data={chartData}>
// //                     <CartesianGrid strokeDasharray="3 3" />
// //                     <XAxis dataKey="subject" />
// //                     <YAxis domain={[0, 100]} />
// //                     <Tooltip />

// //                     {examTypes.map((type) => (
// //                       <Bar
// //                         key={type}
// //                         dataKey={type}
// //                         radius={[4, 4, 0, 0]}
// //                       />
// //                     ))}
// //                   </BarChart>
// //                 </ResponsiveContainer>
// //               )}
// //             </div>
// //           </CardContent>
// //         </Card>

// //         {/* DETAIL LIST */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Detailed Marks</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             {marks.length === 0 && (
// //               <p className="text-center py-6 text-muted-foreground">
// //                 No marks available
// //               </p>
// //             )}

// //             <div className="space-y-3">
// //               {marks.map((m) => (
// //                 <div
// //                   key={m._id}
// //                   className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
// //                 >
// //                   <div>
// //                     <p className="font-medium">{m.subject}</p>
// //                     <p className="text-sm text-muted-foreground">
// //                       {m.examType}
// //                     </p>
// //                   </div>
// //                   <div className="text-right">
// //                     <p className="font-bold">
// //                       {m.marks}/{m.maxMarks}
// //                     </p>
// //                     <Badge className={gradeColor[m.grade]}>
// //                       {m.grade}
// //                     </Badge>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       {/* SUBJECT SELECTION CHART */}
// //       <Card>
// //         <CardHeader>
// //           <div className="flex justify-between items-center">
// //             <CardTitle>Subject Breakdown</CardTitle>

// //             <select
// //               className="border rounded px-3 py-1"
// //               value={selectedSubject ?? ""}
// //               onChange={(e) =>
// //                 setSelectedSubject(e.target.value || null)
// //               }
// //             >
// //               <option value="">Select Subject</option>
// //               {subjects.map((s) => (
// //                 <option key={s} value={s}>
// //                   {s}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>
// //         </CardHeader>

// //         <CardContent>
// //           {!selectedSubject ? (
// //             <p className="text-muted-foreground text-center py-6">
// //               Select a subject to view detailed performance
// //             </p>
// //           ) : subjectData.length === 0 ? (
// //             <p className="text-muted-foreground text-center py-6">
// //               No data available
// //             </p>
// //           ) : (
// //             <div className="h-64">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <BarChart data={subjectData}>
// //                   <CartesianGrid strokeDasharray="3 3" />
// //                   <XAxis dataKey="examType" />
// //                   <YAxis domain={[0, 100]} />
// //                   <Tooltip />
// //                   <Bar dataKey="percent" radius={[4, 4, 0, 0]} />
// //                 </BarChart>
// //               </ResponsiveContainer>
// //             </div>
// //           )}
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { FileText, Award, TrendingUp } from "lucide-react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { toast } from "@/hooks/use-toast";
// import api from "@/api/api";

// const gradeColor: any = {
//   "A+": "bg-success/10 text-success",
//   A: "bg-success/10 text-success",
//   "B+": "bg-info/10 text-info",
//   B: "bg-info/10 text-info",
//   C: "bg-warning/10 text-warning",
//   D: "bg-destructive/10 text-destructive",
//   F: "bg-destructive/10 text-destructive",
// };

// export default function StudentMarks() {
//   const studentId = localStorage.getItem("studentId");

//   const [marks, setMarks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

//   // =============================
//   // LOAD MARKS
//   // =============================
//   useEffect(() => {
//     if (!studentId) return;
//     loadMarks();
//   }, [studentId]);

//   async function loadMarks() {
//     try {
//       const res = await api.get(`/marks/byStudent/${studentId}`);
//       setMarks(res.data || []);
//     } catch (err) {
//       toast({ title: "Failed to load marks" });
//     }
//     setLoading(false);
//   }

//   // =============================
//   // CALCULATIONS
//   // =============================
//   const avgMarks = marks.length
//     ? Math.round(
//         marks.reduce(
//           (s, m) => s + (m.marks / m.maxMarks) * 100,
//           0
//         ) / marks.length
//       )
//     : 0;

//   const bestGrade = marks.length
//     ? [...marks].sort((a, b) => (a.grade < b.grade ? -1 : 1))[0].grade
//     : "-";

//   // =============================
//   // OVERALL GROUPED CHART
//   // =============================
//   const examTypes = [...new Set(marks.map((m) => m.examType))];

//   const chartData = Object.values(
//     marks.reduce((acc: any, m: any) => {
//       if (!acc[m.subject]) {
//         acc[m.subject] = { subject: m.subject };
//       }

//       acc[m.subject][m.examType] = Math.round(
//         (m.marks / m.maxMarks) * 100
//       );

//       return acc;
//     }, {})
//   );

//   // =============================
//   // SUBJECTS
//   // =============================
//   const subjects = [...new Set(marks.map((m) => m.subject))];

//   // =============================
//   // SELECTED SUBJECT DATA
//   // =============================
//   const subjectData = selectedSubject
//     ? marks
//         .filter((m) => m.subject === selectedSubject)
//         .map((m) => ({
//           examType: m.examType,
//           percent: Math.round((m.marks / m.maxMarks) * 100),
//         }))
//     : [];

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold font-heading">My Marks</h1>
//         <p className="text-muted-foreground mt-1">
//           View your academic performance
//         </p>
//       </div>

//       {/* SUMMARY */}
//       <div className="grid gap-4 md:grid-cols-3">
//         <StatCard
//           title="No Of Exams"
//           value={marks.length}
//           icon={FileText}
//           variant="student"
//         />
//         <StatCard
//           title="Average"
//           value={`${avgMarks}%`}
//           icon={TrendingUp}
//           variant="teacher"
//         />
//         <StatCard
//           title="Best Grade"
//           value={bestGrade}
//           icon={Award}
//           variant="staff"
//         />
//       </div>

//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* OVERALL CHART */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Subject-wise Marks by Exam Type</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <div className="h-64">
//               {marks.length === 0 ? (
//                 <p className="text-center text-muted-foreground py-6">
//                   No marks available
//                 </p>
//               ) : (
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={chartData}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="subject" />
//                     <YAxis domain={[0, 100]} />
//                     <Tooltip />
//                     {examTypes.map((type) => (
//                       <Bar
//                         key={type}
//                         dataKey={type}
//                         radius={[4, 4, 0, 0]}
//                       />
//                     ))}
//                   </BarChart>
//                 </ResponsiveContainer>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* DETAIL LIST */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Detailed Marks</CardTitle>
//           </CardHeader>

//           <CardContent>
//             {marks.length === 0 ? (
//               <p className="text-center py-6 text-muted-foreground">
//                 No marks available
//               </p>
//             ) : (
//               <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
//                 {marks.map((m) => (
//                   <div
//                     key={m._id}
//                     className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
//                   >
//                     <div>
//                       <p className="font-medium">{m.subject}</p>
//                       <p className="text-sm text-muted-foreground">
//                         {m.examType}
//                       </p>
//                     </div>

//                     <div className="text-right">
//                       <p className="font-bold">
//                         {m.marks}/{m.maxMarks}
//                       </p>
//                       <Badge className={gradeColor[m.grade]}>
//                         {m.grade}
//                       </Badge>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </div>

//       {/* SUBJECT SELECTION CHART */}
//       <Card>
//         <CardHeader>
//           <div className="flex justify-between items-center">
//             <CardTitle>Subject Breakdown</CardTitle>

//             <select
//               className="border rounded px-3 py-1"
//               value={selectedSubject ?? ""}
//               onChange={(e) =>
//                 setSelectedSubject(e.target.value || null)
//               }
//             >
//               <option value="">Select Subject</option>
//               {subjects.map((s) => (
//                 <option key={s} value={s}>
//                   {s}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </CardHeader>

//         <CardContent>
//           {!selectedSubject ? (
//             <p className="text-muted-foreground text-center py-6">
//               Select a subject to view detailed performance
//             </p>
//           ) : subjectData.length === 0 ? (
//             <p className="text-muted-foreground text-center py-6">
//               No data available
//             </p>
//           ) : (
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={subjectData}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="examType" />
//                   <YAxis domain={[0, 100]} />
//                   <Tooltip />
//                   <Bar dataKey="percent" radius={[4, 4, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Award, TrendingUp, Loader2 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { toast } from "@/hooks/use-toast";
import api from "@/api/api";

const gradeColor: any = {
  "A+": "bg-success/10 text-success",
  A: "bg-success/10 text-success",
  "B+": "bg-info/10 text-info",
  B: "bg-info/10 text-info",
  C: "bg-warning/10 text-warning",
  D: "bg-destructive/10 text-destructive",
  F: "bg-destructive/10 text-destructive",
};

// ✅ truncate helper: string(0,10)+"..."
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

export default function StudentMarks() {
  const studentId = localStorage.getItem("studentId");

  const [marks, setMarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  // =============================
  // LOAD MARKS
  // =============================
  useEffect(() => {
    if (!studentId) return;
    loadMarks();
  }, [studentId]);

  async function loadMarks() {
    try {
      const res = await api.get(`/marks/byStudent/${studentId}`);
      setMarks(res.data || []);
    } catch (err) {
      toast({ title: "Failed to load marks" });
    }
    setLoading(false);
  }

  // =============================
  // CALCULATIONS
  // =============================
  const avgMarks = useMemo(() => {
    return marks.length
      ? Math.round(
          marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
            marks.length
        )
      : 0;
  }, [marks]);

  const bestGrade = useMemo(() => {
    return marks.length
      ? [...marks].sort((a, b) => (a.grade < b.grade ? -1 : 1))[0].grade
      : "-";
  }, [marks]);

  // =============================
  // OVERALL GROUPED CHART
  // =============================
  const examTypes = useMemo(() => {
    return [...new Set(marks.map((m) => m.examType))];
  }, [marks]);

  const chartData = useMemo(() => {
    return Object.values(
      marks.reduce((acc: any, m: any) => {
        if (!acc[m.subject]) {
          acc[m.subject] = { subject: m.subject };
        }

        acc[m.subject][m.examType] = Math.round((m.marks / m.maxMarks) * 100);

        return acc;
      }, {})
    );
  }, [marks]);

  // =============================
  // SUBJECTS
  // =============================
  const subjects = useMemo(() => {
    return [...new Set(marks.map((m) => m.subject))];
  }, [marks]);

  // =============================
  // SELECTED SUBJECT DATA
  // =============================
  const subjectData = useMemo(() => {
    return selectedSubject
      ? marks
          .filter((m) => m.subject === selectedSubject)
          .map((m) => ({
            examType: m.examType,
            percent: Math.round((m.marks / m.maxMarks) * 100),
          }))
      : [];
  }, [marks, selectedSubject]);

  // =============================
  // LOADING UI
  // =============================
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading marks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold font-heading">My Marks</h1>
        <p className="text-muted-foreground mt-1">
          View your academic performance
        </p>
      </div>

      {/* SUMMARY */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="No Of Exams"
          value={marks.length}
          icon={FileText}
          variant="student"
        />
        <StatCard
          title="Average"
          value={`${avgMarks}%`}
          icon={TrendingUp}
          variant="teacher"
        />
        <StatCard
          title="Best Grade"
          value={bestGrade}
          icon={Award}
          variant="staff"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* OVERALL CHART */}
        <Card>
          <CardHeader>
            <CardTitle>Subject-wise Marks by Exam Type</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-64">
              {marks.length === 0 ? (
                <p className="text-center text-muted-foreground py-6">
                  No marks available
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="subject"
                      tickFormatter={(v) => truncateText(v, 8)}
                    />
                    <YAxis domain={[0, 100]} />
                    <Tooltip
                      formatter={(value: any) => [`${value}%`, "Score"]}
                      labelFormatter={(label: any) => `Subject: ${label}`}
                    />
                    {examTypes.map((type) => (
                      <Bar
                        key={type}
                        dataKey={type}
                        radius={[4, 4, 0, 0]}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* DETAIL LIST */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Marks</CardTitle>
          </CardHeader>

          <CardContent>
            {marks.length === 0 ? (
              <p className="text-center py-6 text-muted-foreground">
                No marks available
              </p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                {marks.map((m) => (
                  <div
                    key={m._id}
                    className="flex items-start sm:items-center justify-between gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition"
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className="font-medium truncate"
                        title={m.subject}
                      >
                        {truncateText(m.subject, 18)}
                      </p>
                      <p
                        className="text-sm text-muted-foreground truncate"
                        title={m.examType}
                      >
                        {truncateText(m.examType, 18)}
                      </p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-sm sm:text-base">
                        {m.marks}/{m.maxMarks}
                      </p>
                      <Badge className={gradeColor[m.grade]}>
                        {m.grade}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* SUBJECT SELECTION CHART */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <CardTitle>Subject Breakdown</CardTitle>

            <select
              className="border rounded px-3 py-2 text-sm w-full sm:w-[220px]"
              value={selectedSubject ?? ""}
              disabled={loading || subjects.length === 0}
              onChange={(e) => setSelectedSubject(e.target.value || null)}
            >
              <option value="">Select Subject</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>

        <CardContent>
          {!selectedSubject ? (
            <p className="text-muted-foreground text-center py-6">
              Select a subject to view detailed performance
            </p>
          ) : subjectData.length === 0 ? (
            <p className="text-muted-foreground text-center py-6">
              No data available
            </p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="examType"
                    tickFormatter={(v) => truncateText(v, 10)}
                  />
                  <YAxis domain={[0, 100]} />
                  <Tooltip
                    formatter={(value: any) => [`${value}%`, "Score"]}
                  />
                  <Bar dataKey="percent" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
