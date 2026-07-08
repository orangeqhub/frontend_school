// import { useEffect, useState } from "react";
// import api from "@/api/api";

// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { StatCard } from "@/components/StatCard";

// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { Calendar } from "@/components/ui/calendar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";

// import {
//   CheckCircle,
//   XCircle,
//   Clock,
//   CalendarIcon,
//   Download,
// } from "lucide-react";

// import { format } from "date-fns";
// import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

// export default function StaffAttendance() {
//   const schoolId = localStorage.getItem("schoolid");

//   const [classes, setClasses] = useState<any[]>([]);
//   const [attendance, setAttendance] = useState<any[]>([]);

//   const [selectedClass, setSelectedClass] = useState<string>("all");
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());

//   const [loading, setLoading] = useState(true);

//   // =========================
//   // LOAD CLASSES
//   // =========================
//   useEffect(() => {
//     async function loadClasses() {
//       const res = await api.get(
//         `/classes/BySchool/${schoolId}`
//       );
//       setClasses(res.data);
//     }
//     loadClasses();
//   }, [schoolId]);

//   // =========================
//   // LOAD ATTENDANCE
//   // =========================
//   useEffect(() => {
//     async function loadAttendance() {
//       setLoading(true);
//       try {
//         const date = format(selectedDate, "yyyy-MM-dd");

//         const res = await api.get(
//           `/attendance/byDate/${date}`,
//           selectedClass !== "all"
//             ? { params: { classId: selectedClass } }
//             : undefined
//         );

//         setAttendance(res.data);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadAttendance();
//   }, [selectedDate, selectedClass]);

//   // =========================
//   // STATS
//   // =========================
//   const present =
//     attendance.filter((a) => a.morning === "present").length +
//     attendance.filter((a) => a.afternoon === "present").length;

//   const absent =
//     attendance.filter((a) => a.morning === "absent").length +
//     attendance.filter((a) => a.afternoon === "absent").length;

//   const none =
//     attendance.filter((a) => a.morning === "none").length +
//     attendance.filter((a) => a.afternoon === "none").length;

//   const total = attendance.length * 2;

//   const chartData = [
//     { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
//     { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
//     { name: "none", value: none, color: "hsl(38, 92%, 50%)" },
//   ];

//   const columns = [
//     { key: "studentName", header: "Student" },
//     { key: "className", header: "Class" },
//     { key: "date", header: "Date" },
//     {
//       key: "morning",
//       header: "Morning",
//       render: (row: any) => <StatusBadge status={row.morning} />,
//     },
//     {
//       key: "afternoon",
//       header: "Afternoon",
//       render: (row: any) => <StatusBadge status={row.afternoon} />,
//     },
//     { key: "markedBy", header: "Marked By" },
//   ];

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Attendance</h1>
//           <p className="text-muted-foreground mt-1">
//             View and manage attendance records
//           </p>
//         </div>

//         <div className="flex gap-3">
//           {/* CLASS FILTER */}
//           <Select
//             value={selectedClass}
//             onValueChange={setSelectedClass}
//           >
//             <SelectTrigger className="w-48">
//               <SelectValue placeholder="All Classes" />
//             </SelectTrigger>

//             <SelectContent>
//               <SelectItem value="all">All Classes</SelectItem>

//               {classes.map((c) => (
//                 <SelectItem key={c._id} value={c._id}>
//                   {c.className} - {c.section}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           {/* DATE PICKER */}
//           <Popover>
//             <PopoverTrigger asChild>
//               <Button variant="outline">
//                 <CalendarIcon className="mr-2 h-4 w-4" />
//                 {format(selectedDate, "PPP")}
//               </Button>
//             </PopoverTrigger>

//             <PopoverContent className="w-auto p-0" align="end">
//               <Calendar
//                 mode="single"
//                 selected={selectedDate}
//                 onSelect={(d) => d && setSelectedDate(d)}
//                 initialFocus
//               />
//             </PopoverContent>
//           </Popover>

//           <Button variant="outline">
//             <Download className="mr-2 h-4 w-4" />
//             Export
//           </Button>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-4">
//         <StatCard title="Total Records" value={total} icon={CheckCircle} variant="staff" />
//         <StatCard title="Present" value={present} icon={CheckCircle} variant="teacher" />
//         <StatCard title="Absent" value={absent} icon={XCircle} variant="admin" />
//         <StatCard title="none" value={none} icon={Clock} variant="student" />
//       </div>

//       {/* TABLE + CHART */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         <Card className="lg:col-span-2">
//           <CardHeader>
//             <CardTitle>Attendance Records</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <DataTable
//               data={attendance}
//               columns={columns}
//               searchKey="studentName"
//               searchPlaceholder="Search student..."
//               pageSize={5}
//             />
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Attendance Overview</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <div className="h-64">
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={chartData}
//                     cx="50%"
//                     cy="50%"
//                     innerRadius={50}
//                     outerRadius={80}
//                     dataKey="value"
//                   >
//                     {chartData.map((e, i) => (
//                       <Cell key={i} fill={e.color} />
//                     ))}
//                   </Pie>
//                   <Legend />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import api from "@/api/api";

import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { StatCard } from "@/components/StatCard";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import {
  CheckCircle,
  XCircle,
  Clock,
  CalendarIcon,
  Download,
  Loader2,
} from "lucide-react";

import { format } from "date-fns";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function StaffAttendance() {
  const schoolId = localStorage.getItem("schoolid");

  const [classes, setClasses] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);

  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const [loading, setLoading] = useState(true);

  // UI-only (prevents export double click)
  const [exporting, setExporting] = useState(false);

  // =========================
  // LOAD CLASSES
  // =========================
  useEffect(() => {
    async function loadClasses() {
      const res = await api.get(`/classes/BySchool/${schoolId}`);
      setClasses(res.data);
    }
    loadClasses();
  }, [schoolId]);

  // =========================
  // LOAD ATTENDANCE
  // =========================
  useEffect(() => {
    async function loadAttendance() {
      setLoading(true);
      try {
        const date = format(selectedDate, "yyyy-MM-dd");

        const res = await api.get(
          `/attendance/byDate/${date}`,
          selectedClass !== "all"
            ? { params: { classId: selectedClass } }
            : undefined
        );

        setAttendance(res.data);
      } finally {
        setLoading(false);
      }
    }

    loadAttendance();
  }, [selectedDate, selectedClass]);

  // =========================
  // STATS
  // =========================
  const present =
    attendance.filter((a) => a.morning === "present").length +
    attendance.filter((a) => a.afternoon === "present").length;

  const absent =
    attendance.filter((a) => a.morning === "absent").length +
    attendance.filter((a) => a.afternoon === "absent").length;

  const none =
    attendance.filter((a) => a.morning === "none").length +
    attendance.filter((a) => a.afternoon === "none").length;

  const total = attendance.length * 2;

  const chartData = useMemo(
    () => [
      { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
      { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
      { name: "none", value: none, color: "hsl(38, 92%, 50%)" },
    ],
    [present, absent, none]
  );

  const columns = useMemo(
    () => [
      {
        key: "studentName",
        header: "Student",
        render: (row: any) => (
          <span title={row.studentName}>
            {truncate(row.studentName, 10)}
          </span>
        ),
      },
      {
        key: "className",
        header: "Class",
        render: (row: any) => (
          <span title={row.className}>{truncate(row.className, 10)}</span>
        ),
      },
      {
        key: "date",
        header: "Date",
        render: (row: any) => (
          <span title={row.date}>{truncate(row.date, 10)}</span>
        ),
      },
      {
        key: "morning",
        header: "Morning",
        render: (row: any) => <StatusBadge status={row.morning} />,
      },
      {
        key: "afternoon",
        header: "Afternoon",
        render: (row: any) => <StatusBadge status={row.afternoon} />,
      },
      {
        key: "markedBy",
        header: "Marked By",
        render: (row: any) => (
          <span title={row.markedBy}>{truncate(row.markedBy, 10)}</span>
        ),
      },
    ],
    []
  );

  // UI-only export handler (no backend change)
  const handleExport = async () => {
    if (exporting) return;
    try {
      setExporting(true);
      await new Promise((r) => setTimeout(r, 700));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">
            Attendance
          </h1>
          <p className="text-muted-foreground mt-1 truncate">
            View and manage attendance records
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* CLASS FILTER */}
          <Select
            value={selectedClass}
            onValueChange={setSelectedClass}
            disabled={loading}
          >
            <SelectTrigger className="w-full sm:w-56">
              <SelectValue placeholder="All Classes" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>

              {classes.map((c) => (
                <SelectItem key={c._id} value={c._id}>
                  {truncate(`${c.className} - ${c.section}`, 10)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* DATE PICKER */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                disabled={loading}
                className="w-full sm:w-auto justify-start"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                <span className="truncate">{format(selectedDate, "PPP")}</span>
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(d) => d && setSelectedDate(d)}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            onClick={handleExport}
            disabled={loading || exporting}
            className="w-full sm:w-auto"
          >
            {exporting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            {exporting ? "Exporting..." : "Export"}
          </Button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Records"
          value={total}
          icon={CheckCircle}
          variant="staff"
        />
        <StatCard
          title="Present"
          value={present}
          icon={CheckCircle}
          variant="teacher"
        />
        <StatCard
          title="Absent"
          value={absent}
          icon={XCircle}
          variant="admin"
        />
        <StatCard title="none" value={none} icon={Clock} variant="student" />
      </div>

      {/* TABLE + CHART */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <CardTitle className="truncate">Attendance Records</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center rounded-xl border bg-card p-8">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span className="text-sm">Loading attendance...</span>
                </div>
              </div>
            ) : (
              <DataTable
                data={attendance}
                columns={columns}
                searchKey="studentName"
                searchPlaceholder="Search student..."
                pageSize={5}
              />
            )}
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="truncate">Attendance Overview</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {chartData.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
