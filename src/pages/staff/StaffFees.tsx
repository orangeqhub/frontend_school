// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import { DataTable } from "@/components/DataTable";
// // import { StatusBadge } from "@/components/StatusBadge";
// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // import { CreditCard, DollarSign, Clock, AlertTriangle, Download, Plus } from "lucide-react";
// // import { toast } from "@/hooks/use-toast";
// // import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
// // import api from "@/api/api";

// // const feeTypes = [
// //   "Tuition Fee",
// //   "Lab Fee",
// //   "Library Fee",
// //   "Sports Fee",
// //   "Transport Fee",
// //   "Exam Fee"
// // ];

// // export default function StaffFees() {

// //   const schoolId = localStorage.getItem("schoolid");

// //   const [fees, setFees] = useState<any[]>([]);
// //   const [students, setStudents] = useState<any[]>([]);

// //   const [isDialogOpen, setIsDialogOpen] = useState(false);
// //   const [isPaymentOpen, setIsPaymentOpen] = useState(false);
// //   const [selectedFee, setSelectedFee] = useState<any>(null);

// //   const [formData, setFormData] = useState({
// //     studentId: "",
// //     feeType: "",
// //     amount: 0,
// //     dueDate: ""
// //   });

// //   // =====================================
// //   // LOAD DATA
// //   // =====================================
// //   useEffect(() => {
// //     if (!schoolId) return;

// //     loadStudents();
// //     loadFees();

// //   }, [schoolId]);

// //   async function loadStudents() {
// //     const res = await api.get(
// //       `/students?schoolId=${schoolId}`
// //     );
// //     setStudents(res.data || []);
// //   }

// //   async function loadFees() {
// //     const res = await api.get(
// //       `/fees/bySchool/${schoolId}`
// //     );
// //     setFees(res.data || []);
// //   }

// //   // =====================================
// //   // SUMMARY
// //   // =====================================
// //   const totalFees = fees.reduce((s, f) => s + f.amount, 0);
// //   const paidFees = fees.filter(f => f.status === "paid").reduce((s, f) => s + f.amount, 0);
// //   const pendingFees = fees.filter(f => f.status === "pending").reduce((s, f) => s + f.amount, 0);
// //   const overdueFees = fees.filter(f => f.status === "overdue").reduce((s, f) => s + f.amount, 0);

// //   const chartData = [
// //     { name: "Paid", value: paidFees, color: "hsl(142, 71%, 45%)" },
// //     { name: "Pending", value: pendingFees, color: "hsl(38, 92%, 50%)" },
// //     { name: "Overdue", value: overdueFees, color: "hsl(0, 84%, 60%)" }
// //   ];

// //   // =====================================
// //   // CREATE FEE ENTRY
// //   // =====================================
// //   async function handleSubmit() {

// //     const stu = students.find(s => s._id === formData.studentId);

// //     if (!stu) return toast({ title:"Select a student" });

// //     await api.post("/fees", {
// //       schoolId,
// //       studentId: formData.studentId,
// //       studentName: stu.name,
// //       class: `${stu.className || stu.class}-${stu.section}`,
// //       rollNumber: stu.rollNumber,
// //       feeType: formData.feeType,
// //       amount: formData.amount,
// //       dueDate: formData.dueDate
// //     });

// //     toast({ title:"Fee record created" });

// //     setIsDialogOpen(false);
// //     loadFees();
// //   }

// //   // =====================================
// //   // OPEN PAYMENT DIALOG
// //   // =====================================
// //   function handlePayment(fee:any) {
// //     setSelectedFee(fee);
// //     setIsPaymentOpen(true);
// //   }

// //   // =====================================
// //   // PROCESS PAYMENT
// //   // =====================================
// //   async function processPayment() {

// //     await api.put(`/fees/pay/${selectedFee._id}`);

// //     toast({ title:"Payment processed successfully" });

// //     setIsPaymentOpen(false);
// //     loadFees();
// //   }

// //   return (
// //     <div className="space-y-6">

// //       {/* HEADER */}
// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //         <div>
// //           <h1 className="text-3xl font-bold font-heading">Fees</h1>
// //           <p className="text-muted-foreground mt-1">
// //             Manage fee records and payments
// //           </p>
// //         </div>

// //         <div className="flex gap-3">
// //           <Button variant="outline">
// //             <Download className="mr-2 h-4 w-4" />Export
// //           </Button>

// //           <Button onClick={() => setIsDialogOpen(true)}>
// //             <Plus className="mr-2 h-4 w-4" />Add Fee
// //           </Button>
// //         </div>
// //       </div>

// //       {/* STATS */}
// //       <div className="grid gap-4 md:grid-cols-4">
// //         <StatCard title="Total Fees" value={`₹${totalFees}`} icon={DollarSign} variant="staff" />
// //         <StatCard title="Collected" value={`₹${paidFees}`} icon={CreditCard} variant="teacher" />
// //         <StatCard title="Pending" value={`₹${pendingFees}`} icon={Clock} variant="student" />
// //         <StatCard title="Overdue" value={`₹${overdueFees}`} icon={AlertTriangle} variant="admin" />
// //       </div>

// //       {/* TABLE + CHART */}
// //       <div className="grid gap-6 lg:grid-cols-3">

// //         <Card className="lg:col-span-2">
// //           <CardHeader><CardTitle>Fee Records</CardTitle></CardHeader>
// //           <CardContent>

// //             <DataTable
// //               data={Array.isArray(fees) ? fees : []}
// //               columns={[
// //                 { key:"studentName", header:"Student" },
// //                 { key:"class", header:"Class" },
// //                 { key:"feeType", header:"Type" },
// //                 { key:"amount", header:"Amount", render:(f:any)=>`₹${f.amount}` },
// //                 { key:"dueDate", header:"Due Date" },
// //                 { key:"status", header:"Status", render:(f:any)=>
// //                   <StatusBadge status={f.status} />
// //                 }
// //               ]}
// //               searchKey="studentName"
// //               searchPlaceholder="Search student..."
// //               pageSize={6}
// //               actions={(fee:any)=>
// //                 fee.status !== "paid" && (
// //                   <Button size="sm" variant="outline" onClick={()=>handlePayment(fee)}>
// //                     Pay
// //                   </Button>
// //                 )
// //               }
// //             />

// //           </CardContent>
// //         </Card>

// //         <Card>
// //           <CardHeader><CardTitle>Collection Status</CardTitle></CardHeader>
// //           <CardContent>
// //             <div className="h-64">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <PieChart>
// //                   <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
// //                     {chartData.map((entry,index)=>(
// //                       <Cell key={index} fill={entry.color} />
// //                     ))}
// //                   </Pie>
// //                   <Tooltip formatter={(v:any)=>`₹${v}`} />
// //                   <Legend />
// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </div>
// //           </CardContent>
// //         </Card>

// //       </div>

// //       {/* CREATE FEE DIALOG */}
// //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// //         <DialogContent>
// //           <DialogHeader><DialogTitle>Add Fee Record</DialogTitle></DialogHeader>

// //           <div className="grid gap-4 py-4">

// //             <div className="space-y-2">
// //               <Label>Student</Label>
// //               <Select
// //                 value={formData.studentId}
// //                 onValueChange={v=>setFormData({...formData,studentId:v})}
// //               >
// //                 <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
// //                 <SelectContent>
// //                   {students.map(s=>(
// //                     <SelectItem key={s._id} value={s._id}>
// //                       {s.name} ({s.rollNumber})
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             <div className="space-y-2">
// //               <Label>Fee Type</Label>
// //               <Select
// //                 value={formData.feeType}
// //                 onValueChange={v=>setFormData({...formData,feeType:v})}
// //               >
// //                 <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
// //                 <SelectContent>
// //                   {feeTypes.map(f=>(
// //                     <SelectItem key={f} value={f}>{f}</SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             <div className="grid grid-cols-2 gap-4">
// //               <div className="space-y-2">
// //                 <Label>Amount</Label>
// //                 <Input
// //                   type="number"
// //                   value={formData.amount}
// //                   onChange={e=>setFormData({...formData,amount:Number(e.target.value)})}
// //                 />
// //               </div>

// //               <div className="space-y-2">
// //                 <Label>Due Date</Label>
// //                 <Input
// //                   type="date"
// //                   value={formData.dueDate}
// //                   onChange={e=>setFormData({...formData,dueDate:e.target.value})}
// //                 />
// //               </div>
// //             </div>
// //           </div>

// //           <DialogFooter>
// //             <Button variant="outline" onClick={()=>setIsDialogOpen(false)}>Cancel</Button>
// //             <Button onClick={handleSubmit}>Create</Button>
// //           </DialogFooter>

// //         </DialogContent>
// //       </Dialog>

// //       {/* PAYMENT DIALOG */}
// //       <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
// //         <DialogContent>
// //           <DialogHeader><DialogTitle>Process Payment</DialogTitle></DialogHeader>

// //           {selectedFee && (
// //             <div className="space-y-4 py-4">
// //               <div className="p-4 rounded-lg bg-muted">
// //                 <p className="text-sm text-muted-foreground">Student</p>
// //                 <p className="font-medium">{selectedFee.studentName}</p>
// //               </div>

// //               <div className="grid grid-cols-2 gap-4">
// //                 <div className="p-4 rounded-lg bg-muted">
// //                   <p className="text-sm text-muted-foreground">Fee Type</p>
// //                   <p className="font-medium">{selectedFee.feeType}</p>
// //                 </div>

// //                 <div className="p-4 rounded-lg bg-muted">
// //                   <p className="text-sm text-muted-foreground">Amount</p>
// //                   <p className="font-medium text-lg">₹{selectedFee.amount}</p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           <DialogFooter>
// //             <Button variant="outline" onClick={()=>setIsPaymentOpen(false)}>Cancel</Button>
// //             <Button onClick={processPayment}>Confirm Payment</Button>
// //           </DialogFooter>

// //         </DialogContent>
// //       </Dialog>

// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { CreditCard, DollarSign, Clock, AlertTriangle, Download, Plus } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
// import api from "@/api/api";

// const feeTypes = [
//   "Tuition Fee",
//   "Lab Fee",
//   "Library Fee",
//   "Sports Fee",
//   "Transport Fee",
//   "Exam Fee"
// ];

// export default function StaffFees() {

//   const schoolId = localStorage.getItem("schoolid");

//   const [fees, setFees] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);
//   const [classes, setClasses] = useState<any[]>([]);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isPaymentOpen, setIsPaymentOpen] = useState(false);
//   const [selectedFee, setSelectedFee] = useState<any>(null);

//   const [selectedClassId, setSelectedClassId] = useState("");

//   const [formData, setFormData] = useState({
//     studentId: "",
//     feeType: "",
//     amount: 0,
//     dueDate: ""
//   });

//   useEffect(() => {
//     if (!schoolId) return;
//     loadStudents();
//     loadClasses();
//     loadFees();
//   }, [schoolId]);

//   async function loadStudents() {
//     const res = await api.get(`/students?schoolId=${schoolId}`);
//     setStudents(res.data || []);
//   }

//   async function loadClasses() {
//     const res = await api.get(`/classes/bySchool/${schoolId}`);
//     setClasses(res.data || []);
//   }

//   async function loadFees() {
//     const res = await api.get(`/fees/bySchool/${schoolId}`);
//     setFees(res.data || []);
//   }

//   // FILTER STUDENTS BY CLASS
//   const filteredStudents = selectedClassId
//     ? students.filter(s => s.classId === selectedClassId)
//     : [];

//   const totalFees = fees.reduce((s, f) => s + f.amount, 0);
//   const paidFees = fees.filter(f => f.status === "paid").reduce((s, f) => s + f.amount, 0);
//   const pendingFees = fees.filter(f => f.status === "pending").reduce((s, f) => s + f.amount, 0);
//   const overdueFees = fees.filter(f => f.status === "overdue").reduce((s, f) => s + f.amount, 0);

//   const chartData = [
//     { name: "Paid", value: paidFees, color: "hsl(142, 71%, 45%)" },
//     { name: "Pending", value: pendingFees, color: "hsl(38, 92%, 50%)" },
//     { name: "Overdue", value: overdueFees, color: "hsl(0, 84%, 60%)" }
//   ];

//   async function handleSubmit() {

//     const stu = students.find(s => s._id === formData.studentId);

//     if (!stu) return toast({ title:"Select a student" });

//     await api.post("/fees", {
//       schoolId,
//       studentId: formData.studentId,
//       studentName: stu.name,
//       class: `${stu.className || stu.class}-${stu.section}`,
//       rollNumber: stu.rollNumber,
//       feeType: formData.feeType,
//       amount: formData.amount,
//       dueDate: formData.dueDate
//     });

//     toast({ title:"Fee record created" });
//     setIsDialogOpen(false);
//     loadFees();
//   }

//   function handlePayment(fee:any) {
//     setSelectedFee(fee);
//     setIsPaymentOpen(true);
//   }

//   async function processPayment() {
//     await api.put(`/fees/pay/${selectedFee._id}`);
//     toast({ title:"Payment processed successfully" });
//     setIsPaymentOpen(false);
//     loadFees();
//   }

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Fees</h1>
//           <p className="text-muted-foreground mt-1">
//             Manage fee records and payments
//           </p>
//         </div>

//         <div className="flex gap-3">
//           <Button variant="outline">
//             <Download className="mr-2 h-4 w-4" />Export
//           </Button>

//           <Button onClick={() => setIsDialogOpen(true)}>
//             <Plus className="mr-2 h-4 w-4" />Add Fee
//           </Button>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-4">
//         <StatCard title="Total Fees" value={`₹${totalFees}`} icon={DollarSign} />
//         <StatCard title="Collected" value={`₹${paidFees}`} icon={CreditCard} />
//         <StatCard title="Pending" value={`₹${pendingFees}`} icon={Clock} />
//         <StatCard title="Overdue" value={`₹${overdueFees}`} icon={AlertTriangle} />
//       </div>

//       {/* TABLE + CHART */}
//       <div className="grid gap-6 lg:grid-cols-3">

//         <Card className="lg:col-span-2">
//           <CardHeader><CardTitle>Fee Records</CardTitle></CardHeader>
//           <CardContent>

//             <DataTable
//               data={fees}
//               columns={[
//                 { key:"studentName", header:"Student" },
//                 { key:"class", header:"Class" },
//                 { key:"feeType", header:"Type" },
//                 { key:"amount", header:"Amount", render:(f:any)=>`₹${f.amount}` },
//                 { key:"dueDate", header:"Due Date" },
//                 { key:"status", header:"Status", render:(f:any)=> <StatusBadge status={f.status}/> }
//               ]}
//               searchKey="studentName"
//               pageSize={6}
//               actions={(fee:any)=>
//                 fee.status !== "paid" && (
//                   <Button size="sm" variant="outline" onClick={()=>handlePayment(fee)}>
//                     Pay
//                   </Button>
//                 )
//               }
//             />

//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader><CardTitle>Collection Status</CardTitle></CardHeader>
//           <CardContent>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie data={chartData} innerRadius={50} outerRadius={80} dataKey="value">
//                     {chartData.map((v,i)=> <Cell key={i} fill={v.color}/>)}
//                   </Pie>
//                   <Legend/>
//                   <Tooltip formatter={(v)=>`₹${v}`}/>
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>

//       </div>

//       {/* CREATE FEE DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="max-h-[90vh] overflow-hidden">
//           <DialogHeader><DialogTitle>Add Fee Record</DialogTitle></DialogHeader>

//           <div className="grid gap-4 py-4 overflow-y-auto pr-2" style={{ maxHeight:"65vh" }}>

//             {/* CLASS SELECT */}
//             <div className="space-y-2">
//               <Label>Class</Label>
//               <Select
//                 value={selectedClassId}
//                 onValueChange={(v)=>{
//                   setSelectedClassId(v);
//                   setFormData({...formData,studentId:""});
//                 }}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select class" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {classes.map(c=>(
//                     <SelectItem key={c._id} value={c._id}>
//                       {c.className}-{c.section}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* STUDENT SELECT */}
//             <div className="space-y-2">
//               <Label>Student</Label>
//               <Select
//                 value={formData.studentId}
//                 disabled={!selectedClassId}
//                 onValueChange={v=>setFormData({...formData,studentId:v})}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select student" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {filteredStudents.map(s=>(
//                     <SelectItem key={s._id} value={s._id}>
//                       {s.name} ({s.rollNumber})
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* FEE TYPE */}
//             <div className="space-y-2">
//               <Label>Fee Type</Label>
//               <Select
//                 value={formData.feeType}
//                 onValueChange={v=>setFormData({...formData,feeType:v})}
//               >
//                 <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
//                 <SelectContent>
//                   {feeTypes.map(f=>(
//                     <SelectItem key={f} value={f}>{f}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* AMOUNT & DATE */}
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Amount</Label>
//                 <Input
//                   type="number"
//                   value={formData.amount}
//                   onChange={e=>setFormData({...formData,amount:Number(e.target.value)})}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Due Date</Label>
//                 <Input
//                   type="date"
//                   value={formData.dueDate}
//                   onChange={e=>setFormData({...formData,dueDate:e.target.value})}
//                 />
//               </div>
//             </div>

//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={()=>setIsDialogOpen(false)}>Cancel</Button>
//             <Button onClick={handleSubmit}>Create</Button>
//           </DialogFooter>

//         </DialogContent>
//       </Dialog>

//       {/* PAYMENT DIALOG */}
//       <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
//         <DialogContent className="max-h-[90vh] overflow-hidden">
//           <DialogHeader><DialogTitle>Process Payment</DialogTitle></DialogHeader>

//           <div className="space-y-4 py-4 overflow-y-auto pr-2" style={{ maxHeight:"65vh" }}>
//             {selectedFee && (
//               <>
//                 <div className="p-4 bg-muted rounded-lg">
//                   <p className="text-sm text-muted-foreground">Student</p>
//                   <p className="font-medium">{selectedFee.studentName}</p>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="p-4 bg-muted rounded-lg">
//                     <p className="text-sm text-muted-foreground">Fee Type</p>
//                     <p className="font-medium">{selectedFee.feeType}</p>
//                   </div>

//                   <div className="p-4 bg-muted rounded-lg">
//                     <p className="text-sm text-muted-foreground">Amount</p>
//                     <p className="font-medium text-lg">₹{selectedFee.amount}</p>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={()=>setIsPaymentOpen(false)}>Cancel</Button>
//             <Button onClick={processPayment}>Confirm Payment</Button>
//           </DialogFooter>

//         </DialogContent>
//       </Dialog>

//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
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
import {
  CreditCard,
  DollarSign,
  Clock,
  AlertTriangle,
  Download,
  Plus,
  Loader2,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import api from "@/api/api";

const feeTypes = [
  "Tuition Fee",
  "Lab Fee",
  "Library Fee",
  "Sports Fee",
  "Transport Fee",
  "Exam Fee",
];

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function StaffFees() {
  const schoolId = localStorage.getItem("schoolid");

  const [fees, setFees] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<any>(null);

  const [selectedClassId, setSelectedClassId] = useState("");

  const [formData, setFormData] = useState({
    studentId: "",
    feeType: "",
    amount: 0,
    dueDate: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!schoolId) return;

    (async () => {
      try {
        setLoading(true);
        await Promise.all([loadStudents(), loadClasses(), loadFees()]);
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

  async function loadFees() {
    const res = await api.get(`/fees/bySchool/${schoolId}`);
    setFees(res.data || []);
  }

  // FILTER STUDENTS BY CLASS
  const filteredStudents = useMemo(() => {
    return selectedClassId
      ? students.filter((s) => s.classId === selectedClassId)
      : [];
  }, [students, selectedClassId]);

  const totalFees = fees.reduce((s, f) => s + (f.amount || 0), 0);
  const paidFees = fees
    .filter((f) => f.status === "paid")
    .reduce((s, f) => s + (f.amount || 0), 0);
  const pendingFees = fees
    .filter((f) => f.status === "pending")
    .reduce((s, f) => s + (f.amount || 0), 0);
  const overdueFees = fees
    .filter((f) => f.status === "overdue")
    .reduce((s, f) => s + (f.amount || 0), 0);

  const chartData = [
    { name: "Paid", value: paidFees, color: "hsl(142, 71%, 45%)" },
    { name: "Pending", value: pendingFees, color: "hsl(38, 92%, 50%)" },
    { name: "Overdue", value: overdueFees, color: "hsl(0, 84%, 60%)" },
  ];

  async function handleSubmit() {
    if (submitting) return;

    try {
      setSubmitting(true);

      const stu = students.find((s) => s._id === formData.studentId);

      if (!stu) return toast({ title: "Select a student" });

      if (!formData.feeType) {
        return toast({ title: "Select fee type", variant: "destructive" });
      }

      if (!formData.amount || formData.amount <= 0) {
        return toast({ title: "Enter valid amount", variant: "destructive" });
      }

      if (!formData.dueDate) {
        return toast({ title: "Select due date", variant: "destructive" });
      }

      await api.post("/fees", {
        schoolId,
        studentId: formData.studentId,
        studentName: stu.name,
        class: `${stu.className || stu.class}-${stu.section}`,
        rollNumber: stu.rollNumber,
        feeType: formData.feeType,
        amount: formData.amount,
        dueDate: formData.dueDate,
      });

      toast({ title: "Fee record created" });
      setIsDialogOpen(false);
      await loadFees();
    } catch (e: any) {
      toast({
        title: e?.response?.data?.message || "Failed to create fee record",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handlePayment(fee: any) {
    setSelectedFee(fee);
    setIsPaymentOpen(true);
  }

  async function processPayment() {
    if (!selectedFee?._id) return;
    if (paying) return;

    try {
      setPaying(true);

      await api.put(`/fees/pay/${selectedFee._id}`);

      toast({ title: "Payment processed successfully" });
      setIsPaymentOpen(false);
      await loadFees();
    } catch (e: any) {
      toast({
        title: e?.response?.data?.message || "Payment failed",
        variant: "destructive",
      });
    } finally {
      setPaying(false);
    }
  }

  const openCreateDialog = () => {
    if (loading) return;

    setSelectedClassId("");
    setFormData({
      studentId: "",
      feeType: "",
      amount: 0,
      dueDate: "",
    });
    setIsDialogOpen(true);
  };

  const disableTopActions = loading || submitting || paying;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">Fees</h1>
          <p className="text-muted-foreground mt-1 truncate">
            Manage fee records and payments
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button variant="outline" disabled={disableTopActions}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>

          <Button onClick={openCreateDialog} disabled={disableTopActions}>
            <Plus className="mr-2 h-4 w-4" />
            Add Fee
          </Button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Total Fees" value={`₹${totalFees.toLocaleString()}`} icon={DollarSign} />
        <StatCard title="Collected" value={`₹${paidFees.toLocaleString()}`} icon={CreditCard} />
        <StatCard title="Pending" value={`₹${pendingFees.toLocaleString()}`} icon={Clock} />
        <StatCard title="Overdue" value={`₹${overdueFees.toLocaleString()}`} icon={AlertTriangle} />
      </div>

      {/* TABLE + CHART */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading fee records...</span>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="truncate">Fee Records</CardTitle>
            </CardHeader>

            <CardContent>
              <DataTable
                data={fees}
                columns={[
                  {
                    key: "studentName",
                    header: "Student",
                    render: (f: any) => (
                      <span title={f.studentName}>
                        {truncate(f.studentName, 10)}
                      </span>
                    ),
                  },
                  {
                    key: "class",
                    header: "Class",
                    render: (f: any) => (
                      <span title={f.class}>
                        {truncate(f.class, 10)}
                      </span>
                    ),
                  },
                  {
                    key: "feeType",
                    header: "Type",
                    render: (f: any) => (
                      <span title={f.feeType}>
                        {truncate(f.feeType, 10)}
                      </span>
                    ),
                  },
                  {
                    key: "amount",
                    header: "Amount",
                    render: (f: any) => `₹${Number(f.amount || 0).toLocaleString()}`,
                  },
                  {
                    key: "dueDate",
                    header: "Due Date",
                    render: (f: any) => (
                      <span title={f.dueDate}>
                        {truncate(f.dueDate, 10)}
                      </span>
                    ),
                  },
                  {
                    key: "status",
                    header: "Status",
                    render: (f: any) => <StatusBadge status={f.status} />,
                  },
                ]}
                searchKey="studentName"
                pageSize={6}
                actions={(fee: any) =>
                  fee.status !== "paid" && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={paying || submitting}
                      onClick={() => handlePayment(fee)}
                    >
                      Pay
                    </Button>
                  )
                }
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="truncate">Collection Status</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={50}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {chartData.map((v, i) => (
                        <Cell key={i} fill={v.color} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip formatter={(v) => `₹${v}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* CREATE FEE DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Add Fee Record</DialogTitle>
          </DialogHeader>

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
                  setFormData({ ...formData, studentId: "" });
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

            {/* STUDENT SELECT */}
            <div className="space-y-2">
              <Label>Student</Label>
              <Select
                value={formData.studentId}
                disabled={!selectedClassId || submitting}
                onValueChange={(v) => setFormData({ ...formData, studentId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select student" />
                </SelectTrigger>

                <SelectContent>
                  {filteredStudents.map((s: any) => (
                    <SelectItem key={s._id} value={s._id}>
                      {truncate(`${s.name} (${s.rollNumber})`, 25)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* FEE TYPE */}
            <div className="space-y-2">
              <Label>Fee Type</Label>
              <Select
                value={formData.feeType}
                disabled={submitting}
                onValueChange={(v) => setFormData({ ...formData, feeType: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {feeTypes.map((f) => (
                    <SelectItem key={f} value={f}>
                      {truncate(f, 25)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* AMOUNT & DATE */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={formData.amount}
                  disabled={submitting}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={formData.dueDate}
                  disabled={submitting}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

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
                  Creating...
                </>
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* PAYMENT DIALOG */}
      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Process Payment</DialogTitle>
          </DialogHeader>

          <div
            className="space-y-4 py-4 overflow-y-auto pr-2"
            style={{ maxHeight: "65vh" }}
          >
            {selectedFee && (
              <>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Student</p>
                  <p className="font-medium" title={selectedFee.studentName}>
                    {truncate(selectedFee.studentName, 10)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Fee Type</p>
                    <p className="font-medium" title={selectedFee.feeType}>
                      {truncate(selectedFee.feeType, 10)}
                    </p>
                  </div>

                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="font-medium text-lg">
                      ₹{Number(selectedFee.amount || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              disabled={paying}
              onClick={() => setIsPaymentOpen(false)}
            >
              Cancel
            </Button>

            <Button disabled={paying} onClick={processPayment}>
              {paying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Confirm Payment"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
