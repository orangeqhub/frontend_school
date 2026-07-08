// // // import { useEffect, useState } from "react";
// // // import { StatCard } from "@/components/StatCard";
// // // import { DataTable } from "@/components/DataTable";
// // // import { StatusBadge } from "@/components/StatusBadge";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { CheckCircle, XCircle, Clock, Calendar } from "lucide-react";
// // // import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
// // // import api from "@/api/api";

// // // export default function StudentAttendance() {
// // //   // 👉 replace with logged-in student's Mongo _id
// // //   const studentId = localStorage.getItem("studentId");

// // //   const [attendance, setAttendance] = useState([]);
// // //   const [loading, setLoading] = useState(true);

// // //   // ===============================
// // //   // LOAD DATA
// // //   // ===============================
// // //   useEffect(() => {
// // //     async function loadAttendance() {
// // //       try {
// // //         const res = await api.get(
// // //           `/attendance/byStudent/${studentId}`
// // //         );
// // //         const data = await res.data;
// // //         setAttendance(data);
// // //       } catch (err) {
// // //         console.error("Failed to load attendance", err);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     }

// // //     loadAttendance();
// // //   }, [studentId]);

// // //   // ===============================
// // //   // CALCULATIONS
// // //   // ===============================
// // //   const present = attendance.filter((a) => a.status === "present").length;
// // //   const absent = attendance.filter((a) => a.status === "absent").length;
// // //   const late = attendance.filter((a) => a.status === "late").length;
// // //   const total = attendance.length;

// // //   const chartData = [
// // //     { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
// // //     { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
// // //     { name: "Late", value: late, color: "hsl(38, 92%, 50%)" },
// // //   ];

// // //   if (loading) return <p className="p-4">Loading attendance...</p>;

// // //   return (
// // //     <div className="space-y-6">
// // //       {/* HEADER */}
// // //       <div>
// // //         <h1 className="text-3xl font-bold font-heading">My Attendance</h1>
// // //         <p className="text-muted-foreground mt-1">
// // //           View your attendance records
// // //         </p>
// // //       </div>

// // //       {/* STATS */}
// // //       <div className="grid gap-4 md:grid-cols-4">
// // //         <StatCard
// // //           title="Total Days"
// // //           value={total}
// // //           icon={Calendar}
// // //           variant="student"
// // //         />
// // //         <StatCard
// // //           title="Present"
// // //           value={present}
// // //           icon={CheckCircle}
// // //           variant="teacher"
// // //         />
// // //         <StatCard
// // //           title="Absent"
// // //           value={absent}
// // //           icon={XCircle}
// // //           variant="admin"
// // //         />
// // //         <StatCard title="Late" value={late} icon={Clock} variant="staff" />
// // //       </div>

// // //       {/* TABLE + CHART */}
// // //       <div className="grid gap-6 lg:grid-cols-3">
// // //         {/* HISTORY TABLE */}
// // //         <Card className="lg:col-span-2">
// // //           <CardHeader>
// // //             <CardTitle>Attendance History</CardTitle>
// // //           </CardHeader>

// // //           <CardContent>
// // //             <DataTable
// // //               data={attendance}
// // //               columns={[
// // //                 { key: "date", header: "Date" },
// // //                 {
// // //                   key: "morning",
// // //                   header: "Morning",
// // //                   render: (row) => <StatusBadge status={row.morning} />,
// // //                 },
// // //                 {
// // //                   key: "afternoon",
// // //                   header: "Afternoon",
// // //                   render: (row) => <StatusBadge status={row.afternoon} />,
// // //                 },
// // //               ]}
// // //               pageSize={5}
// // //             />
// // //           </CardContent>
// // //         </Card>

// // //         {/* CHART */}
// // //         <Card>
// // //           <CardHeader>
// // //             <CardTitle>Attendance Overview</CardTitle>
// // //           </CardHeader>

// // //           <CardContent>
// // //             <div className="h-64">
// // //               <ResponsiveContainer width="100%" height="100%">
// // //                 <PieChart>
// // //                   <Pie
// // //                     data={chartData}
// // //                     cx="50%"
// // //                     cy="50%"
// // //                     innerRadius={50}
// // //                     outerRadius={80}
// // //                     dataKey="value"
// // //                   >
// // //                     {chartData.map((entry, i) => (
// // //                       <Cell key={i} fill={entry.color} />
// // //                     ))}
// // //                   </Pie>
// // //                   <Legend />
// // //                 </PieChart>
// // //               </ResponsiveContainer>
// // //             </div>
// // //           </CardContent>
// // //         </Card>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import { useEffect, useState } from "react";
// // import { StatCard } from "@/components/StatCard";
// // import { DataTable } from "@/components/DataTable";
// // import { StatusBadge } from "@/components/StatusBadge";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { CheckCircle, XCircle, Clock, Calendar } from "lucide-react";
// // import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
// // import api from "@/api/api";

// // export default function StudentAttendance() {
// //   const studentId = localStorage.getItem("studentId");

// //   const [attendance, setAttendance] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   // ===============================
// //   // LOAD DATA
// //   // ===============================
// //   useEffect(() => {
// //     async function loadAttendance() {
// //       try {
// //         const res = await api.get(`/attendance/byStudent/${studentId}`);
// //         setAttendance(res.data || []);
// //       } catch (err) {
// //         console.error("Failed to load attendance", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     if (studentId) loadAttendance();
// //   }, [studentId]);

// //   // ===============================
// //   // CALCULATIONS (session-wise)
// //   // ===============================
// //   const sessionCounts = attendance.reduce(
// //     (acc, day) => {
// //       const sessions = [day.morning, day.afternoon];

// //       sessions.forEach((s) => {
// //         if (s === "present") acc.present++;
// //         else if (s === "absent") acc.absent++;
// //         else if (s === "late") acc.late++;
// //       });

// //       return acc;
// //     },
// //     { present: 0, absent: 0, late: 0 }
// //   );

// //   const present = sessionCounts.present;
// //   const absent = sessionCounts.absent;
// //   const late = sessionCounts.late;
// //   const total = present + absent + late;

// //   const chartData = [
// //     { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
// //     { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
// //     { name: "Late", value: late, color: "hsl(38, 92%, 50%)" },
// //   ];

// //   if (loading) return <p className="p-4">Loading attendance...</p>;

// //   return (
// //     <div className="space-y-6">
// //       {/* HEADER */}
// //       <div>
// //         <h1 className="text-3xl font-bold font-heading">My Attendance</h1>
// //         <p className="text-muted-foreground mt-1">
// //           View your attendance records
// //         </p>
// //       </div>

// //       {/* STATS */}
// //       <div className="grid gap-4 md:grid-cols-4">
// //         <StatCard title="Total Sessions" value={total} icon={Calendar} variant="student" />
// //         <StatCard title="Present" value={present} icon={CheckCircle} variant="teacher" />
// //         <StatCard title="Absent" value={absent} icon={XCircle} variant="admin" />
// //         <StatCard title="Late" value={late} icon={Clock} variant="staff" />
// //       </div>

// //       {/* TABLE + CHART */}
// //       <div className="grid gap-6 lg:grid-cols-3">
// //         {/* HISTORY TABLE */}
// //         <Card className="lg:col-span-2">
// //           <CardHeader>
// //             <CardTitle>Attendance History</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             <DataTable
// //               data={attendance}
// //               columns={[
// //                 { key: "date", header: "Date" },
// //                 {
// //                   key: "morning",
// //                   header: "Morning",
// //                   render: (row) => <StatusBadge status={row.morning} />,
// //                 },
// //                 {
// //                   key: "afternoon",
// //                   header: "Afternoon",
// //                   render: (row) => <StatusBadge status={row.afternoon} />,
// //                 },
// //               ]}
// //               pageSize={5}
// //             />
// //           </CardContent>
// //         </Card>

// //         {/* CHART */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Attendance Overview</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             <div className="h-64">
// //               <ResponsiveContainer width="100%" height="100%">
// //                 <PieChart>
// //                   <Pie
// //                     data={chartData}
// //                     cx="50%"
// //                     cy="50%"
// //                     innerRadius={50}
// //                     outerRadius={80}
// //                     dataKey="value"
// //                     label
// //                   >
// //                     {chartData.map((entry, i) => (
// //                       <Cell key={i} fill={entry.color} />
// //                     ))}
// //                   </Pie>
// //                   <Legend />
// //                 </PieChart>
// //               </ResponsiveContainer>
// //             </div>
// //           </CardContent>
// //         </Card>
// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { StatCard } from "@/components/StatCard";
// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { CheckCircle, XCircle, Calendar } from "lucide-react";
// import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
// import api from "@/api/api";

// export default function StudentAttendance() {
//   const studentId = localStorage.getItem("studentId");

//   const [attendance, setAttendance] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ===============================
//   // LOAD DATA
//   // ===============================
//   useEffect(() => {
//     async function loadAttendance() {
//       try {
//         const res = await api.get(`/attendance/byStudent/${studentId}`);
//         setAttendance(res.data || []);
//       } catch (err) {
//         console.error("Failed to load attendance", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     if (studentId) loadAttendance();
//   }, [studentId]);

//   // ===============================
//   // CALCULATIONS (Present / Absent only)
//   // ===============================
//   const sessionCounts = attendance.reduce(
//     (acc, day) => {
//       const sessions = [day.morning, day.afternoon];

//       sessions.forEach((s) => {
//         if (s === "present") acc.present++;
//         else if (s === "absent") acc.absent++;
//         else acc.notmention++;
//       });

//       return acc;
//     },
//     { present: 0, absent: 0,notmention:0  }
//   );

//   const present = sessionCounts.present;
//   const absent = sessionCounts.absent;
//   const total = present + absent + sessionCounts.notmention;

//   const chartData = [
//     { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
//     { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
//     { name: "Not taken", value: sessionCounts.notmention, color: "hsla(36, 84%, 60%, 1.00)" },
//   ];

//   if (loading) return <p className="p-4">Loading attendance...</p>;

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold font-heading">My Attendance</h1>
//         <p className="text-muted-foreground mt-1">
//           View your attendance records
//         </p>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-3">
//         <StatCard
//           title="Total Sessions"
//           value={total}
//           icon={Calendar}
//           variant="student"
//         />
//         <StatCard
//           title="Present"
//           value={present}
//           icon={CheckCircle}
//           variant="teacher"
//         />
//         <StatCard
//           title="Absent"
//           value={absent}
//           icon={XCircle}
//           variant="admin"
//         />
//       </div>

//       {/* TABLE + CHART */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* HISTORY TABLE */}
//         <Card className="lg:col-span-2">
//           <CardHeader>
//             <CardTitle>Attendance History</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <DataTable
//               data={attendance}
//               columns={[
//                 { key: "date", header: "Date" },
//                 {
//                   key: "morning",
//                   header: "Morning",
//                   render: (row) => <StatusBadge status={row.morning} />,
//                 },
//                 {
//                   key: "afternoon",
//                   header: "Afternoon",
//                   render: (row) => <StatusBadge status={row.afternoon} />,
//                 },
//               ]}
//               pageSize={5}
//             />
//           </CardContent>
//         </Card>

//         {/* CHART */}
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
//                     label
//                   >
//                     {chartData.map((entry, i) => (
//                       <Cell key={i} fill={entry.color} />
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
import { StatCard } from "@/components/StatCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Calendar, Loader2 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import api from "@/api/api";

const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

export default function StudentAttendance() {
  const studentId = localStorage.getItem("studentId");

  const [attendance, setAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ===============================
  // LOAD DATA
  // ===============================
  useEffect(() => {
    async function loadAttendance() {
      try {
        const res = await api.get(`/attendance/byStudent/${studentId}`);
        setAttendance(res.data || []);
      } catch (err) {
        console.error("Failed to load attendance", err);
      } finally {
        setLoading(false);
      }
    }

    if (studentId) loadAttendance();
    else setLoading(false);
  }, [studentId]);

  // ===============================
  // CALCULATIONS (Present / Absent only)
  // ===============================
  const sessionCounts = useMemo(() => {
    return attendance.reduce(
      (acc: any, day: any) => {
        const sessions = [day.morning, day.afternoon];

        sessions.forEach((s) => {
          if (s === "present") acc.present++;
          else if (s === "absent") acc.absent++;
          else acc.notmention++;
        });

        return acc;
      },
      { present: 0, absent: 0, notmention: 0 }
    );
  }, [attendance]);

  const present = sessionCounts.present;
  const absent = sessionCounts.absent;
  const total = present + absent + sessionCounts.notmention;

  const chartData = useMemo(
    () => [
      { name: "Present", value: present, color: "hsl(142, 71%, 45%)" },
      { name: "Absent", value: absent, color: "hsl(0, 84%, 60%)" },
      {
        name: "Not taken",
        value: sessionCounts.notmention,
        color: "hsla(36, 84%, 60%, 1.00)",
      },
    ],
    [present, absent, sessionCounts.notmention]
  );

  // ===============================
  // UI STATES
  // ===============================
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading attendance...</p>
        </div>
      </div>
    );
  }

  if (!studentId) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg font-semibold">Student not found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Please login again to view attendance.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold font-heading">My Attendance</h1>
        <p className="text-muted-foreground mt-1">
          View your attendance records
        </p>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Sessions"
          value={total}
          icon={Calendar}
          variant="student"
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
      </div>

      {/* TABLE + CHART */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* HISTORY TABLE */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Attendance History</CardTitle>
          </CardHeader>

          <CardContent>
            <DataTable
              data={attendance}
              columns={[
                {
                  key: "date",
                  header: "Date",
                  render: (row: any) => (
                    <span
                      className="text-sm font-medium"
                      title={String(row.date || "")}
                    >
                      {truncateText(row.date, 12)}
                    </span>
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
              ]}
              pageSize={5}
            />

            {!attendance.length && (
              <p className="text-sm text-muted-foreground text-center mt-4">
                No attendance records found.
              </p>
            )}
          </CardContent>
        </Card>

        {/* CHART */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) =>
                      value > 0 ? `${truncateText(name, 10)}: ${value}` : ""
                    }
                  >
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend
                    formatter={(value: any) => truncateText(value, 12)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 space-y-1 text-sm text-muted-foreground">
              <p>
                Total Sessions: <span className="font-medium">{total}</span>
              </p>
              <p>
                Present: <span className="font-medium">{present}</span>
              </p>
              <p>
                Absent: <span className="font-medium">{absent}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
