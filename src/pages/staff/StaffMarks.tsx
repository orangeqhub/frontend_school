// // // import { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { DataTable } from "@/components/DataTable";
// // // import { StatCard } from "@/components/StatCard";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Button } from "@/components/ui/button";
// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogFooter,
// // //   DialogHeader,
// // //   DialogTitle,
// // // } from "@/components/ui/dialog";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import {
// // //   Select,
// // //   SelectContent,
// // //   SelectItem,
// // //   SelectTrigger,
// // //   SelectValue,
// // // } from "@/components/ui/select";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import { Badge } from "@/components/ui/badge";
// // // import { Plus, FileText, Award, TrendingUp, Download } from "lucide-react";
// // // import { toast } from "@/hooks/use-toast";
// // // import {
// // //   BarChart,
// // //   Bar,
// // //   XAxis,
// // //   YAxis,
// // //   CartesianGrid,
// // //   Tooltip,
// // //   ResponsiveContainer,
// // //   Legend,
// // // } from "recharts";
// // // import api from "@/api/api";

// // // const examTypes = [
// // //   "Mid-Term",
// // //   "Final",
// // //   "Unit Test 1",
// // //   "Unit Test 2",
// // //   "Quarterly",
// // // ];

// // // const subjects = [
// // //   "Mathematics","Physics","Chemistry","Biology",
// // //   "English","History","Geography","Computer Science",
// // //   "Science","Telugu","Urdu","Hindi","social studies","General knowledge","Language 2",
// // // ];

// // // const gradeColor: Record<string, string> = {
// // //   "A+": "bg-success/10 text-success",
// // //   A: "bg-success/10 text-success",
// // //   "B+": "bg-info/10 text-info",
// // //   B: "bg-info/10 text-info",
// // //   "C+": "bg-warning/10 text-warning",
// // //   C: "bg-warning/10 text-warning",
// // //   D: "bg-destructive/10 text-destructive",
// // //   F: "bg-destructive/10 text-destructive",
// // // };

// // // export default function StaffMarks() {
// // //   const schoolId = localStorage.getItem("schoolid");

// // //   const [marks, setMarks] = useState<any[]>([]);
// // //   const [students, setStudents] = useState<any[]>([]);
// // //   const [classes, setClasses] = useState<any[]>([]);
// // //   const [selectedClass, setSelectedClass] = useState("all");
// // //   const [isDialogOpen, setIsDialogOpen] = useState(false);

// // //   const [formData, setFormData] = useState({
// // //     studentId: "",
// // //     subject: "",
// // //     examType: "",
// // //     marks: 0,
// // //     maxMarks: 100,
// // //     remarks: "",
// // //     rollNumber: "",
// // //   });

// // //   // =============================
// // //   // LOAD DATA
// // //   // =============================
// // //   useEffect(() => {
// // //     if (!schoolId) return;

// // //     loadStudents();
// // //     loadClasses();
// // //     loadMarks();
// // //   }, [schoolId]);

// // //   async function loadStudents() {
// // //     const res = await api.get(
// // //       `/students?schoolId=${schoolId}`
// // //     );
// // //     setStudents(res.data || []);
// // //   }

// // //   async function loadClasses() {
// // //     const res = await api.get(
// // //       `/classes/bySchool/${schoolId}`
// // //     );
// // //     setClasses(res.data || []);
// // //   }

// // //   async function loadMarks() {
// // //     const res = await api.get(
// // //       `/marks/bySchool/${schoolId}`
// // //     );
// // //     setMarks(res.data || []);
// // //   }

// // //   // =============================
// // //   // CALCULATE SUMMARY
// // //   // =============================
// // //   const avgMarks = marks.length
// // //     ? Math.round(
// // //         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
// // //           marks.length
// // //       )
// // //     : 0;

// // //   const topPerformers = marks.filter(
// // //     (m) => m.grade === "A+" || m.grade === "A"
// // //   ).length;

// // //   const subjectAvg = subjects.map((sub) => ({
// // //     subject: sub.slice(0, 4),
// // //     average: Math.round(
// // //       marks.filter((m) => m.subject === sub).reduce((s, m) => s + m.marks, 0) /
// // //         Math.max(marks.filter((m) => m.subject === sub).length, 1)
// // //     ),
// // //   }));

// // //   // =============================
// // //   // HANDLE CREATE MARK ENTRY
// // //   // =============================
// // //   async function handleSubmit() {
// // //     if (!formData.studentId) return toast({ title: "Select a student" });

// // //     const res = await api.post("/marks", {
// // //       ...formData,
// // //       schoolId,
// // //     });

// // //     toast({ title: "Marks added successfully" });

// // //     setIsDialogOpen(false);
// // //     loadMarks();
// // //   }

// // //   return (
// // //     <div className="space-y-6">
// // //       {/* HEADER */}
// // //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// // //         <div>
// // //           <h1 className="text-3xl font-bold font-heading">Marks</h1>
// // //           <p className="text-muted-foreground mt-1">
// // //             Manage student marks and grades
// // //           </p>
// // //         </div>

// // //         <div className="flex gap-3">
// // //           <Button variant="outline">
// // //             <Download className="mr-2 h-4 w-4" />
// // //             Export
// // //           </Button>

// // //           <Button onClick={() => setIsDialogOpen(true)}>
// // //             <Plus className="mr-2 h-4 w-4" />
// // //             Add Marks
// // //           </Button>
// // //         </div>
// // //       </div>

// // //       {/* CARDS */}
// // //       <div className="grid gap-4 md:grid-cols-3">
// // //         <StatCard
// // //           title="Total Records"
// // //           value={marks.length}
// // //           icon={FileText}
// // //           variant="staff"
// // //         />
// // //         <StatCard
// // //           title="Average Score"
// // //           value={`${avgMarks}%`}
// // //           icon={TrendingUp}
// // //           variant="teacher"
// // //         />
// // //         <StatCard
// // //           title="Top Performers"
// // //           value={topPerformers}
// // //           icon={Award}
// // //           variant="student"
// // //         />
// // //       </div>

// // //       {/* TABLE + CHART */}
// // //       <div className="grid gap-6 lg:grid-cols-3">
// // //         <Card className="lg:col-span-2">
// // //           <CardHeader>
// // //             <CardTitle>Marks Records</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <DataTable
// // //               data={Array.isArray(marks) ? marks : []}
// // //               columns={[
// // //                 { key: "rollNumber", header: "rollNumber",render: (m: any) => `${m.rollNumber}`, },
// // //                 { key: "studentName", header: "Student" },
// // //                 { key: "subject", header: "Subject" },
// // //                 { key: "examType", header: "Exam" },
// // //                 {
// // //                   key: "marks",
// // //                   header: "Marks",
// // //                   render: (m: any) => `${m.marks}/${m.maxMarks}`,
// // //                 },
// // //                 {
// // //                   key: "grade",
// // //                   header: "Grade",
// // //                   render: (m: any) => (
// // //                     <Badge className={gradeColor[m.grade]}>{m.grade}</Badge>
// // //                   ),
// // //                 },
// // //               ]}
// // //               searchKey="studentName"
// // //               searchPlaceholder="Search student..."
// // //               pageSize={6}
// // //             />
// // //           </CardContent>
// // //         </Card>

// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Subject Average</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <div className="h-64">
// // //               <ResponsiveContainer width="100%" height="100%">
// // //                 <BarChart data={subjectAvg} layout="vertical">
// // //                   <CartesianGrid strokeDasharray="3 3" />
// // //                   <XAxis type="number" domain={[0, 100]} />
// // //                   <YAxis dataKey="subject" type="category" width={40} />
// // //                   <Tooltip />
// // //                   <Bar
// // //                     dataKey="average"
// // //                     fill="hsl(271, 81%, 56%)"
// // //                     radius={[0, 4, 4, 0]}
// // //                   />
// // //                 </BarChart>
// // //               </ResponsiveContainer>
// // //             </div>
// // //           </CardContent>
// // //         </Card>
// // //       </div>

// // //       {/* ADD MARKS DIALOG */}
// // //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// // //         <DialogContent>
// // //           <DialogHeader>
// // //             <DialogTitle>Add Marks</DialogTitle>
// // //           </DialogHeader>

// // //           <div className="grid gap-4 py-4">
// // //             <div className="space-y-2">
// // //               <Label>Student</Label>
// // //               <Select
// // //                 value={formData.studentId}
// // //                 onValueChange={(v) => {
// // //                   const stu = students.find((s) => s._id === v);
// // //                   setFormData({
// // //                     ...formData,
// // //                     studentId: v,
// // //                     rollNumber: stu?.rollNumber || "",
// // //                   });
// // //                 }}
// // //               >
// // //                 <SelectTrigger>
// // //                   <SelectValue placeholder="Select student" />
// // //                 </SelectTrigger>
// // //                 <SelectContent>
// // //                   {students.map((s) => (
// // //                     <SelectItem key={s._id} value={s._id}>
// // //                       {s.name}
// // //                     </SelectItem>
// // //                   ))}
// // //                 </SelectContent>
// // //               </Select>
// // //             </div>

// // //             <div className="grid grid-cols-2 gap-4">
// // //               <div className="space-y-2">
// // //                 <Label>Subject</Label>
// // //                 <Select
// // //                   value={formData.subject}
// // //                   onValueChange={(v) =>
// // //                     setFormData({ ...formData, subject: v })
// // //                   }
// // //                 >
// // //                   <SelectTrigger>
// // //                     <SelectValue placeholder="Select subject" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     {subjects.map((s) => (
// // //                       <SelectItem key={s} value={s}>
// // //                         {s}
// // //                       </SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               </div>

// // //               <div className="space-y-2">
// // //                 <Label>Exam Type</Label>
// // //                 <Select
// // //                   value={formData.examType}
// // //                   onValueChange={(v) =>
// // //                     setFormData({ ...formData, examType: v })
// // //                   }
// // //                 >
// // //                   <SelectTrigger>
// // //                     <SelectValue placeholder="Select exam" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     {examTypes.map((e) => (
// // //                       <SelectItem key={e} value={e}>
// // //                         {e}
// // //                       </SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               </div>
// // //             </div>

// // //             <div className="grid grid-cols-2 gap-4">
// // //               <div className="space-y-2">
// // //                 <Label>Marks Obtained</Label>
// // //                 <Input
// // //                   type="number"
// // //                   value={formData.marks}
// // //                   onChange={(e) =>
// // //                     setFormData({ ...formData, marks: Number(e.target.value) })
// // //                   }
// // //                 />
// // //               </div>

// // //               <div className="space-y-2">
// // //                 <Label>Maximum Marks</Label>
// // //                 <Input
// // //                   type="number"
// // //                   value={formData.maxMarks}
// // //                   onChange={(e) =>
// // //                     setFormData({
// // //                       ...formData,
// // //                       maxMarks: Number(e.target.value),
// // //                     })
// // //                   }
// // //                 />
// // //               </div>
// // //             </div>

// // //             <div className="space-y-2">
// // //               <Label>Remarks</Label>
// // //               <Textarea
// // //                 value={formData.remarks}
// // //                 onChange={(e) =>
// // //                   setFormData({ ...formData, remarks: e.target.value })
// // //                 }
// // //               />
// // //             </div>
// // //           </div>

// // //           <DialogFooter>
// // //             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
// // //               Cancel
// // //             </Button>
// // //             <Button onClick={handleSubmit}>Add Marks</Button>
// // //           </DialogFooter>
// // //         </DialogContent>
// // //       </Dialog>
// // //     </div>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import api from "@/api/api";
// // import { DataTable } from "@/components/DataTable";
// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogFooter,
// //   DialogHeader,
// //   DialogTitle,
// // } from "@/components/ui/dialog";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Badge } from "@/components/ui/badge";
// // import { Plus, FileText, Award, TrendingUp, Download } from "lucide-react";
// // import { toast } from "@/hooks/use-toast";
// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";

// // const examTypes = [
// //   "Mid-Term",
// //   "Final",
// //   "Unit Test 1",
// //   "Unit Test 2",
// //   "Quarterly",
// // ];

// // const subjects = [
// //   "Mathematics","Physics","Chemistry","Biology",
// //   "English","History","Geography","Computer Science",
// //   "Science","Telugu","Urdu","Hindi","social studies","General knowledge","Language 2",
// // ];

// // const gradeColor: Record<string, string> = {
// //   "A+": "bg-success/10 text-success",
// //   A: "bg-success/10 text-success",
// //   "B+": "bg-info/10 text-info",
// //   B: "bg-info/10 text-info",
// //   "C+": "bg-warning/10 text-warning",
// //   C: "bg-warning/10 text-warning",
// //   D: "bg-destructive/10 text-destructive",
// //   F: "bg-destructive/10 text-destructive",
// // };

// // export default function StaffMarks() {
// //   const schoolId = localStorage.getItem("schoolid");

// //   const [marks, setMarks] = useState<any[]>([]);
// //   const [students, setStudents] = useState<any[]>([]);
// //   const [classes, setClasses] = useState<any[]>([]);
// //   const [isDialogOpen, setIsDialogOpen] = useState(false);

// //   const [selectedClassId, setSelectedClassId] = useState("");

// //   const [formData, setFormData] = useState({
// //     studentId: "",
// //     subject: "",
// //     examType: "",
// //     marks: 0,
// //     maxMarks: 100,
// //     remarks: "",
// //     rollNumber: "",
// //   });

// //   // =============================
// //   // LOAD DATA
// //   // =============================
// //   useEffect(() => {
// //     if (!schoolId) return;

// //     loadStudents();
// //     loadClasses();
// //     loadMarks();
// //   }, [schoolId]);

// //   async function loadStudents() {
// //     const res = await api.get(`/students?schoolId=${schoolId}`);
// //     setStudents(res.data || []);
// //   }

// //   async function loadClasses() {
// //     const res = await api.get(`/classes/bySchool/${schoolId}`);
// //     setClasses(res.data || []);
// //   }

// //   async function loadMarks() {
// //     const res = await api.get(`/marks/bySchool/${schoolId}`);
// //     setMarks(res.data || []);
// //   }

// //   // =============================
// //   // FILTER STUDENTS BY CLASS
// //   // =============================
// //   const filteredStudents = selectedClassId
// //     ? students.filter((s) => s.classId === selectedClassId)
// //     : [];

// //   // =============================
// //   // SUMMARY
// //   // =============================
// //   const avgMarks = marks.length
// //     ? Math.round(
// //         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
// //           marks.length
// //       )
// //     : 0;

// //   const topPerformers = marks.filter(
// //     (m) => m.grade === "A+" || m.grade === "A"
// //   ).length;

// //   const subjectAvg = subjects.map((sub) => ({
// //     subject: sub.slice(0, 4),
// //     average: Math.round(
// //       marks.filter((m) => m.subject === sub).reduce((s, m) => s + m.marks, 0) /
// //         Math.max(marks.filter((m) => m.subject === sub).length, 1)
// //     ),
// //   }));

// //   // =============================
// //   // SUBMIT MARKS
// //   // =============================
// //   async function handleSubmit() {
// //     if (!formData.studentId)
// //       return toast({ title: "Please select a student" });

// //     await api.post("/marks", {
// //       ...formData,
// //       schoolId,
// //     });

// //     toast({ title: "Marks added successfully" });

// //     setIsDialogOpen(false);
// //     loadMarks();
// //   }

// //   return (
// //     <div className="space-y-6">
// //       {/* HEADER */}
// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //         <div>
// //           <h1 className="text-3xl font-bold font-heading">Marks</h1>
// //           <p className="text-muted-foreground mt-1">
// //             Manage student marks and grades
// //           </p>
// //         </div>

// //         <div className="flex gap-3">
// //           <Button variant="outline">
// //             <Download className="mr-2 h-4 w-4" />
// //             Export
// //           </Button>

// //           <Button onClick={() => setIsDialogOpen(true)}>
// //             <Plus className="mr-2 h-4 w-4" />
// //             Add Marks
// //           </Button>
// //         </div>
// //       </div>

// //       {/* CARDS */}
// //       <div className="grid gap-4 md:grid-cols-3">
// //         <StatCard title="Total Records" value={marks.length} icon={FileText} />
// //         <StatCard title="Average Score" value={`${avgMarks}%`} icon={TrendingUp} />
// //         <StatCard title="Top Performers" value={topPerformers} icon={Award} />
// //       </div>

// //       {/* TABLE & CHART */}
// //       <div className="grid gap-6 lg:grid-cols-3">
// //         <Card className="lg:col-span-2">
// //           <CardHeader>
// //             <CardTitle>Marks Records</CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <DataTable
// //               data={marks}
// //               columns={[
// //                 { key: "rollNumber", header: "Roll No" },
// //                 { key: "studentName", header: "Student" },
// //                 { key: "subject", header: "Subject" },
// //                 { key: "examType", header: "Exam" },
// //                 {
// //                   key: "marks",
// //                   header: "Marks",
// //                   render: (m: any) => `${m.marks}/${m.maxMarks}`,
// //                 },
// //                 {
// //                   key: "grade",
// //                   header: "Grade",
// //                   render: (m: any) => (
// //                     <Badge className={gradeColor[m.grade]}>{m.grade}</Badge>
// //                   ),
// //                 },
// //               ]}
// //               searchKey="studentName"
// //               pageSize={6}
// //             />
// //           </CardContent>
// //         </Card>

// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Subject Average</CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <div className="h-64">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <BarChart data={subjectAvg} layout="vertical">
// //                   <CartesianGrid strokeDasharray="3 3" />
// //                   <XAxis type="number" domain={[0, 100]} />
// //                   <YAxis dataKey="subject" type="category" width={40} />
// //                   <Tooltip />
// //                   <Bar dataKey="average" fill="hsl(271,81%,56%)" />
// //                 </BarChart>
// //               </ResponsiveContainer>
// //             </div>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       {/* ADD MARKS MODAL */}
// //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// //         <DialogContent>
// //           <DialogHeader>
// //             <DialogTitle>Add Marks</DialogTitle>
// //           </DialogHeader>

// //           <div className="grid gap-4 py-4">

// //             {/* CLASS SELECT */}
// //             <div className="space-y-2">
// //               <Label>Class</Label>
// //               <Select
// //                 value={selectedClassId}
// //                 onValueChange={(v) => {
// //                   setSelectedClassId(v);
// //                   setFormData({ ...formData, studentId: "", rollNumber: "" });
// //                 }}
// //               >
// //                 <SelectTrigger>
// //                   <SelectValue placeholder="Select class" />
// //                 </SelectTrigger>

// //                 <SelectContent>
// //                   {classes.map((c) => (
// //                     <SelectItem key={c._id} value={c._id}>
// //                       {c.className}-{c.section}
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             {/* STUDENT SELECT */}
// //             <div className="space-y-2">
// //               <Label>Student</Label>
// //               <Select
// //                 value={formData.studentId}
// //                 onValueChange={(v) => {
// //                   const stu = filteredStudents.find((s) => s._id === v);
// //                   setFormData({
// //                     ...formData,
// //                     studentId: v,
// //                     rollNumber: stu?.rollNumber || "",
// //                   });
// //                 }}
// //                 disabled={!selectedClassId}
// //               >
// //                 <SelectTrigger>
// //                   <SelectValue placeholder="Select student" />
// //                 </SelectTrigger>

// //                 <SelectContent>
// //                   {filteredStudents.map((s) => (
// //                     <SelectItem key={s._id} value={s._id}>
// //                       {s.name}
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             {/* SUBJECT + EXAM */}
// //             <div className="grid grid-cols-2 gap-4">
// //               <div className="space-y-2">
// //                 <Label>Subject</Label>
// //                 <Select
// //                   value={formData.subject}
// //                   onValueChange={(v) => setFormData({ ...formData, subject: v })}
// //                 >
// //                   <SelectTrigger>
// //                     <SelectValue placeholder="Select subject" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     {subjects.map((s) => (
// //                       <SelectItem key={s} value={s}>
// //                         {s}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>

// //               <div className="space-y-2">
// //                 <Label>Exam Type</Label>
// //                 <Select
// //                   value={formData.examType}
// //                   onValueChange={(v) =>
// //                     setFormData({ ...formData, examType: v })
// //                   }
// //                 >
// //                   <SelectTrigger>
// //                     <SelectValue placeholder="Select exam" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     {examTypes.map((e) => (
// //                       <SelectItem key={e} value={e}>
// //                         {e}
// //                       </SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </div>

// //             {/* MARKS */}
// //             <div className="grid grid-cols-2 gap-4">
// //               <div className="space-y-2">
// //                 <Label>Marks Obtained</Label>
// //                 <Input
// //                   type="number"
// //                   value={formData.marks}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, marks: Number(e.target.value) })
// //                   }
// //                 />
// //               </div>

// //               <div className="space-y-2">
// //                 <Label>Maximum Marks</Label>
// //                 <Input
// //                   type="number"
// //                   value={formData.maxMarks}
// //                   onChange={(e) =>
// //                     setFormData({
// //                       ...formData,
// //                       maxMarks: Number(e.target.value),
// //                     })
// //                   }
// //                 />
// //               </div>
// //             </div>

// //             {/* REMARKS */}
// //             <div className="space-y-2">
// //               <Label>Remarks</Label>
// //               <Textarea
// //                 value={formData.remarks}
// //                 onChange={(e) =>
// //                   setFormData({ ...formData, remarks: e.target.value })
// //                 }
// //               />
// //             </div>
// //           </div>

// //           <DialogFooter>
// //             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
// //               Cancel
// //             </Button>
// //             <Button onClick={handleSubmit}>Add Marks</Button>
// //           </DialogFooter>
// //         </DialogContent>
// //       </Dialog>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import api from "@/api/api";
// import { DataTable } from "@/components/DataTable";
// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Plus, FileText, Award, TrendingUp, Download } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const examTypes = [
//   "Mid-Term",
//   "Final",
//   "Unit Test 1",
//   "Unit Test 2",
//   "Quarterly",
//   "Others",
// ];

// const subjects = [
//   "Mathematics",
//   "Physics",
//   "Chemistry",
//   "Biology",
//   "English",
//   "History",
//   "Geography",
//   "Computer Science",
//   "Science",
//   "Telugu",
//   "Urdu",
//   "Hindi",
//   "social studies",
//   "General knowledge",
//   "Language 2",
// ];

// const gradeColor: Record<string, string> = {
//   "A+": "bg-success/10 text-success",
//   A: "bg-success/10 text-success",
//   "B+": "bg-info/10 text-info",
//   B: "bg-info/10 text-info",
//   "C+": "bg-warning/10 text-warning",
//   C: "bg-warning/10 text-warning",
//   D: "bg-destructive/10 text-destructive",
//   F: "bg-destructive/10 text-destructive",
// };

// export default function StaffMarks() {
//   const schoolId = localStorage.getItem("schoolid");

//   const [marks, setMarks] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);
//   const [classes, setClasses] = useState<any[]>([]);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);

//   const [selectedClassId, setSelectedClassId] = useState("");

//   const [formData, setFormData] = useState({
//     studentId: "",
//     subject: "",
//     examType: "",
//     marks: 0,
//     maxMarks: 100,
//     remarks: "",
//     rollNumber: "",
//   });

//   useEffect(() => {
//     if (!schoolId) return;
//     loadStudents();
//     loadClasses();
//     loadMarks();
//   }, [schoolId]);

//   async function loadStudents() {
//     const res = await api.get(`/students?schoolId=${schoolId}`);
//     setStudents(res.data || []);
//   }

//   async function loadClasses() {
//     const res = await api.get(`/classes/bySchool/${schoolId}`);
//     setClasses(res.data || []);
//   }

//   async function loadMarks() {
//     const res = await api.get(`/marks/bySchool/${schoolId}`);
//     setMarks(res.data || []);
//   }

//   const filteredStudents = selectedClassId
//     ? students.filter((s) => s.classId === selectedClassId)
//     : [];

//   const avgMarks = marks.length
//     ? Math.round(
//         marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) /
//           marks.length
//       )
//     : 0;

//   const topPerformers = marks.filter(
//     (m) => m.grade === "A+" || m.grade === "A"
//   ).length;

//   const subjectAvg = subjects.map((sub) => ({
//     subject: sub.slice(0, 4),
//     average: Math.round(
//       marks.filter((m) => m.subject === sub).reduce((s, m) => s + m.marks, 0) /
//         Math.max(marks.filter((m) => m.subject === sub).length, 1)
//     ),
//   }));

//   async function handleSubmit() {
//     if (!formData.studentId) return toast({ title: "Please select a student" });

//     await api.post("/marks", {
//       ...formData,
//       schoolId,
//     });

//     toast({ title: "Marks added successfully" });
//     setIsDialogOpen(false);
//     loadMarks();
//   }

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Marks</h1>
//           <p className="text-muted-foreground mt-1">
//             Manage student marks and grades
//           </p>
//         </div>

//         <div className="flex gap-3">
//           <Button variant="outline">
//             <Download className="mr-2 h-4 w-4" />
//             Export
//           </Button>

//           <Button onClick={() => setIsDialogOpen(true)}>
//             <Plus className="mr-2 h-4 w-4" />
//             Add Marks
//           </Button>
//         </div>
//       </div>

//       {/* CARDS */}
//       <div className="grid gap-4 md:grid-cols-3">
//         <StatCard title="Total Records" value={marks.length} icon={FileText} />
//         <StatCard
//           title="Average Score"
//           value={`${avgMarks}%`}
//           icon={TrendingUp}
//         />
//         <StatCard title="Top Performers" value={topPerformers} icon={Award} />
//       </div>

//       {/* TABLE + CHART */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         <Card className="lg:col-span-2">
//           <CardHeader>
//             <CardTitle>Marks Records</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <DataTable
//               data={marks}
//               columns={[
//                 { key: "rollNumber", header: "Roll No" },
//                 { key: "studentName", header: "Student" },
//                 { key: "subject", header: "Subject" },
//                 { key: "examType", header: "Exam" },
//                 {
//                   key: "marks",
//                   header: "Marks",
//                   render: (m: any) => `${m.marks}/${m.maxMarks}`,
//                 },
//                 {
//                   key: "grade",
//                   header: "Grade",
//                   render: (m: any) => (
//                     <Badge className={gradeColor[m.grade]}>{m.grade}</Badge>
//                   ),
//                 },
//               ]}
//               searchKey="studentName"
//               pageSize={6}
//             />
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Subject Average</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={subjectAvg} layout="vertical">
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis type="number" domain={[0, 100]} />
//                   <YAxis dataKey="subject" type="category" width={40} />
//                   <Tooltip />
//                   <Bar dataKey="average" fill="hsl(271,81%,56%)" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* ADD MARKS DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="max-h-[90vh] overflow-hidden">
//           <DialogHeader>
//             <DialogTitle>Add Marks</DialogTitle>
//           </DialogHeader>

//           {/* SCROLLABLE FORM */}
//           <div
//             className="grid gap-4 py-4 overflow-y-auto pr-2"
//             style={{ maxHeight: "65vh" }}
//           >
//             {/* CLASS SELECT */}
//             <div className="space-y-2">
//               <Label>Class</Label>
//               <Select
//                 value={selectedClassId}
//                 onValueChange={(v) => {
//                   setSelectedClassId(v);
//                   setFormData({ ...formData, studentId: "", rollNumber: "" });
//                 }}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select class" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {classes.map((c) => (
//                     <SelectItem key={c._id} value={c._id}>
//                       {c.className}-{c.section}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* STUDENT */}
//             <div className="space-y-2">
//               <Label>Student</Label>
//               <Select
//                 value={formData.studentId}
//                 onValueChange={(v) => {
//                   const stu = filteredStudents.find((s) => s._id === v);
//                   setFormData({
//                     ...formData,
//                     studentId: v,
//                     rollNumber: stu?.rollNumber || "",
//                   });
//                 }}
//                 disabled={!selectedClassId}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select student" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {filteredStudents.map((s) => (
//                     <SelectItem key={s._id} value={s._id}>
//                       {s.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* SUBJECT & EXAM */}
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Subject</Label>
//                 <Select
//                   value={formData.subject}
//                   onValueChange={(v) =>
//                     setFormData({ ...formData, subject: v })
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select subject" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {subjects.map((s) => (
//                       <SelectItem key={s} value={s}>
//                         {s}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label>Exam Type</Label>

//                 <Select
//                   value={
//                     examTypes.includes(formData.examType)
//                       ? formData.examType
//                       : "Others"
//                   }
//                   onValueChange={(v) => {
//                     if (v === "Others") {
//                       setFormData({ ...formData, examType: "" });
//                     } else {
//                       setFormData({ ...formData, examType: v });
//                     }
//                   }}
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select exam" />
//                   </SelectTrigger>

//                   <SelectContent>
//                     {examTypes.map((e) => (
//                       <SelectItem key={e} value={e}>
//                         {e}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 {/* Show input when Others is selected */}
//                 {!["Unit Test", "Mid Term", "Final"].includes(
//                   formData.examType
//                 ) && (
//                   <input
//                     type="text"
//                     className="border p-2 rounded w-full"
//                     placeholder="Enter exam type"
//                     value={formData.examType}
//                     onChange={(e) =>
//                       setFormData({ ...formData, examType: e.target.value })
//                     }
//                   />
//                 )}
//               </div>
//             </div>

//             {/* MARKS */}
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Marks Obtained</Label>
//                 <Input
//                   type="number"
//                   value={formData.marks}
//                   onChange={(e) =>
//                     setFormData({ ...formData, marks: Number(e.target.value) })
//                   }
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Maximum Marks</Label>
//                 <Input
//                   type="number"
//                   value={formData.maxMarks}
//                   onChange={(e) =>
//                     setFormData({
//                       ...formData,
//                       maxMarks: Number(e.target.value),
//                     })
//                   }
//                 />
//               </div>
//             </div>

//             {/* REMARKS */}
//             <div className="space-y-2">
//               <Label>Remarks</Label>
//               <Textarea
//                 value={formData.remarks}
//                 onChange={(e) =>
//                   setFormData({ ...formData, remarks: e.target.value })
//                 }
//               />
//             </div>
//           </div>

//           {/* FIXED FOOTER */}
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={handleSubmit}>Add Marks</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import api from "@/api/api";
import { DataTable } from "@/components/DataTable";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, Award, TrendingUp, Download, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const examTypes = ["Mid-Term", "Final", "Unit Test 1", "Unit Test 2", "Quarterly", "Others"];

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Computer Science",
  "Science",
  "Telugu",
  "Urdu",
  "Hindi",
  "social studies",
  "General knowledge",
  "Language 2",
];

const gradeColor: Record<string, string> = {
  "A+": "bg-success/10 text-success",
  A: "bg-success/10 text-success",
  "B+": "bg-info/10 text-info",
  B: "bg-info/10 text-info",
  "C+": "bg-warning/10 text-warning",
  C: "bg-warning/10 text-warning",
  D: "bg-destructive/10 text-destructive",
  F: "bg-destructive/10 text-destructive",
};

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function StaffMarks() {
  const schoolId = localStorage.getItem("schoolid");

  const [marks, setMarks] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [selectedClassId, setSelectedClassId] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    studentId: "",
    subject: "",
    examType: "",
    marks: 0,
    maxMarks: 100,
    remarks: "",
    rollNumber: "",
  });

  useEffect(() => {
    if (!schoolId) return;

    (async () => {
      try {
        setLoading(true);
        await Promise.all([loadStudents(), loadClasses(), loadMarks()]);
      } finally {
        setLoading(false);
      }
    })();
  }, [schoolId]);

  async function loadStudents() {
    const res = await api.get(`/students?schoolId=${schoolId}`);
    setStudents(res.data || []);
  }

  async function loadClasses() {
    const res = await api.get(`/classes/bySchool/${schoolId}`);
    setClasses(res.data || []);
  }

  async function loadMarks() {
    const res = await api.get(`/marks/bySchool/${schoolId}`);
    setMarks(res.data || []);
  }

  const filteredStudents = useMemo(() => {
    return selectedClassId
      ? students.filter((s) => s.classId === selectedClassId)
      : [];
  }, [students, selectedClassId]);

  const avgMarks = marks.length
    ? Math.round(
        marks.reduce((s, m) => s + (m.marks / m.maxMarks) * 100, 0) / marks.length
      )
    : 0;

  const topPerformers = marks.filter((m) => m.grade === "A+" || m.grade === "A").length;

  const subjectAvg = useMemo(() => {
    return subjects.map((sub) => ({
      subject: sub.slice(0, 4),
      average: Math.round(
        marks
          .filter((m) => m.subject === sub)
          .reduce((s, m) => s + m.marks, 0) /
          Math.max(marks.filter((m) => m.subject === sub).length, 1)
      ),
    }));
  }, [marks]);

  const openDialog = () => {
    if (loading) return;

    setSelectedClassId("");
    setFormData({
      studentId: "",
      subject: "",
      examType: "",
      marks: 0,
      maxMarks: 100,
      remarks: "",
      rollNumber: "",
    });

    setIsDialogOpen(true);
  };

  async function handleSubmit() {
    if (submitting) return;

    try {
      setSubmitting(true);

      if (!formData.studentId) {
        return toast({ title: "Please select a student", variant: "destructive" });
      }

      if (!formData.subject) {
        return toast({ title: "Please select a subject", variant: "destructive" });
      }

      if (!formData.examType) {
        return toast({ title: "Please select exam type", variant: "destructive" });
      }

      if (formData.maxMarks <= 0) {
        return toast({ title: "Max marks must be greater than 0", variant: "destructive" });
      }

      if (formData.marks < 0 || formData.marks > formData.maxMarks) {
        return toast({
          title: `Marks must be between 0 and ${formData.maxMarks}`,
          variant: "destructive",
        });
      }

      await api.post("/marks", {
        ...formData,
        schoolId,
      });

      toast({ title: "Marks added successfully" });
      setIsDialogOpen(false);
      await loadMarks();
    } catch (e: any) {
      toast({
        title: e?.response?.data?.message || "Failed to add marks",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">Marks</h1>
          <p className="text-muted-foreground mt-1 truncate">
            Manage student marks and grades
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="outline" disabled={loading || submitting}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>

          <Button onClick={openDialog} disabled={loading || submitting}>
            <Plus className="mr-2 h-4 w-4" />
            Add Marks
          </Button>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Records" value={marks.length} icon={FileText} />
        <StatCard title="Average Score" value={`${avgMarks}%`} icon={TrendingUp} />
        <StatCard title="Top Performers" value={topPerformers} icon={Award} />
      </div>

      {/* TABLE + CHART */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading marks...</span>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="truncate">Marks Records</CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                data={marks}
                columns={[
                  {
                    key: "rollNumber",
                    header: "Roll No",
                    render: (m: any) => (
                      <span title={m.rollNumber}>{truncate(m.rollNumber, 10)}</span>
                    ),
                  },
                  {
                    key: "studentName",
                    header: "Student",
                    render: (m: any) => (
                      <span title={m.studentName}>{truncate(m.studentName, 10)}</span>
                    ),
                  },
                  {
                    key: "subject",
                    header: "Subject",
                    render: (m: any) => (
                      <span title={m.subject}>{truncate(m.subject, 10)}</span>
                    ),
                  },
                  {
                    key: "examType",
                    header: "Exam",
                    render: (m: any) => (
                      <span title={m.examType}>{truncate(m.examType, 10)}</span>
                    ),
                  },
                  {
                    key: "marks",
                    header: "Marks",
                    render: (m: any) => `${m.marks}/${m.maxMarks}`,
                  },
                  {
                    key: "grade",
                    header: "Grade",
                    render: (m: any) => (
                      <Badge className={gradeColor[m.grade] || ""}>
                        {truncate(m.grade, 10)}
                      </Badge>
                    ),
                  },
                ]}
                searchKey="studentName"
                pageSize={6}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="truncate">Subject Average</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectAvg} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="subject" type="category" width={40} />
                    <Tooltip />
                    <Bar dataKey="average" fill="hsl(271,81%,56%)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ADD MARKS DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Add Marks</DialogTitle>
          </DialogHeader>

          {/* SCROLLABLE FORM */}
          <div
            className="grid gap-4 py-4 overflow-y-auto pr-2"
            style={{ maxHeight: "65vh" }}
          >
            {/* CLASS SELECT */}
            <div className="space-y-2">
              <Label>Class</Label>
              <Select
                value={selectedClassId}
                disabled={submitting}
                onValueChange={(v) => {
                  setSelectedClassId(v);
                  setFormData({ ...formData, studentId: "", rollNumber: "" });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>

                <SelectContent>
                  {classes.map((c: any) => (
                    <SelectItem key={c._id} value={c._id}>
                      {truncate(`${c.className}-${c.section}`, 20)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* STUDENT */}
            <div className="space-y-2">
              <Label>Student</Label>
              <Select
                value={formData.studentId}
                disabled={!selectedClassId || submitting}
                onValueChange={(v) => {
                  const stu = filteredStudents.find((s) => s._id === v);
                  setFormData({
                    ...formData,
                    studentId: v,
                    rollNumber: stu?.rollNumber || "",
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>

                <SelectContent>
                  {filteredStudents.map((s: any) => (
                    <SelectItem key={s._id} value={s._id}>
                      {truncate(s.name, 20)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* SUBJECT & EXAM */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Select
                  value={formData.subject}
                  disabled={submitting}
                  onValueChange={(v) => setFormData({ ...formData, subject: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => (
                      <SelectItem key={s} value={s}>
                        {truncate(s, 20)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Exam Type</Label>

                <Select
                  value={examTypes.includes(formData.examType) ? formData.examType : "Others"}
                  disabled={submitting}
                  onValueChange={(v) => {
                    if (v === "Others") {
                      setFormData({ ...formData, examType: "" });
                    } else {
                      setFormData({ ...formData, examType: v });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select exam" />
                  </SelectTrigger>

                  <SelectContent>
                    {examTypes.map((e) => (
                      <SelectItem key={e} value={e}>
                        {truncate(e, 20)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Show input when Others is selected */}
                {!examTypes.includes(formData.examType) && (
                  <input
                    type="text"
                    className="border p-2 rounded w-full"
                    placeholder="Enter exam type"
                    value={formData.examType}
                    onChange={(e) =>
                      setFormData({ ...formData, examType: e.target.value })
                    }
                    disabled={submitting}
                  />
                )}
              </div>
            </div>

            {/* MARKS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Marks Obtained</Label>
                <Input
                  type="number"
                  value={formData.marks}
                  disabled={submitting}
                  onChange={(e) =>
                    setFormData({ ...formData, marks: Number(e.target.value) })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Maximum Marks</Label>
                <Input
                  type="number"
                  value={formData.maxMarks}
                  disabled={submitting}
                  onChange={(e) =>
                    setFormData({ ...formData, maxMarks: Number(e.target.value) })
                  }
                />
              </div>
            </div>

            {/* REMARKS */}
            <div className="space-y-2">
              <Label>Remarks</Label>
              <Textarea
                value={formData.remarks}
                disabled={submitting}
                onChange={(e) =>
                  setFormData({ ...formData, remarks: e.target.value })
                }
                placeholder="Optional notes..."
              />
            </div>
          </div>

          {/* FIXED FOOTER */}
          <DialogFooter>
            <Button
              variant="outline"
              disabled={submitting}
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>

            <Button disabled={submitting} onClick={handleSubmit}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Add Marks"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
