// import { useEffect, useState } from "react";
// import axios from "axios";

// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import {
//   GraduationCap,
//   Users,
//   BookOpen,
//   CreditCard,
//   Activity,
// } from "lucide-react";
// import api from "@/api/api";

// const days = [
//   "Sunday",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
// ];

// export default function StaffDashboard() {
//   const schoolId = localStorage.getItem("schoolid");

//   const [students, setStudents] = useState<any[]>([]);
//   const [teachers, setTeachers] = useState<any[]>([]);
//   const [classes, setClasses] = useState<any[]>([]);
//   const [fees, setFees] = useState<any[]>([]);
//   const [timetable, setTimetable] = useState<any[]>([]);
//   const [activities, setActivities] = useState<any[]>([]);

//   const today = days[new Date().getDay()];

//   useEffect(() => {
//     if (!schoolId) return;

//     loadStudents();
//     loadTeachers();
//     loadClasses();
//     loadFees();
//     loadTimetable();
//     loadActivities();
//   }, [schoolId]);

//   async function loadStudents() {
//     const res = await api.get(`/students?schoolId=${schoolId}`);
//     setStudents(res.data || []);
//   }

//   async function loadTeachers() {
//     const res = await api.get(`/teachers/bySchool/${schoolId}`);
//     setTeachers(res.data || []);
//   }

//   async function loadClasses() {
//     const res = await api.get(`/classes/bySchool/${schoolId}`);
//     setClasses(res.data || []);
//   }

//   async function loadFees() {
//     const res = await api.get(`/fees/bySchool/${schoolId}`);
//     setFees(res.data || []);
//   }

//   // Optional — customize based on your API
//   async function loadTimetable() {
//     try {
//       const res = await api.get(`/timetable/bySchool/${schoolId}`);
//       setTimetable(res.data || []);
//     } catch {}
//   }

//   // Optional — recent activity placeholder
//   async function loadActivities() {
//     setActivities([
//       {
//         id: 1,
//         message: "New student admission completed",
//         timestamp: "2 mins ago",
//       },
//       { id: 2, message: "Fee payment received", timestamp: "10 mins ago" },
//       { id: 3, message: "Class updated", timestamp: "1 hour ago" },
//     ]);
//   }

//   // ==========================
//   // DASHBOARD METRICS
//   // ==========================
//   const paidFees = fees
//     .filter((f) => f.status === "paid")
//     .reduce((s, f) => s + (f.amount || 0), 0);

//   return (
//     <div className="space-y-8">
//       <div>
//         <h1 className="text-3xl font-bold font-heading">Staff Dashboard</h1>
//         <p className="text-muted-foreground mt-1">
//           Welcome back! Here's your overview.
//         </p>
//       </div>

//       {/* ================= CARDS ================= */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         <StatCard
//           title="Total Students"
//           value={students.length}
//           icon={GraduationCap}
//           variant="staff"
//         />

//         <StatCard
//           title="Total Teachers"
//           value={teachers.length}
//           icon={Users}
//           variant="staff"
//         />

//         <StatCard
//           title="Classes"
//           value={classes.length}
//           icon={BookOpen}
//           variant="staff"
//         />

//         <StatCard
//           title="Fee Collection"
//           value={`₹${paidFees.toLocaleString()}`}
//           icon={CreditCard}
//           variant="staff"
//         />
//       </div>

//       {/* ================= RECENT ACTIVITY + TODAY ================= */}
//       <div className="grid gap-6 lg:grid-cols-2">
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Activity className="h-5 w-5 text-staff" />
//               Recent Activity
//             </CardTitle>
//           </CardHeader>

//           <CardContent>
//             <div className="space-y-4">
//               {activities.map((a) => (
//                 <div key={a.id} className="flex gap-3">
//                   <div className="w-2 h-2 rounded-full bg-staff mt-2" />
//                   <div>
//                     <p className="text-sm">{a.message}</p>
//                     <p className="text-xs text-muted-foreground">
//                       {a.timestamp}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Today's Schedule</CardTitle>
//           </CardHeader>

//           <CardContent>
//             <div className="space-y-3">
//               {timetable
//                 .filter((t) => t.day === today)
//                 .slice(0, 4)
//                 .map((t) => {
//                   // Find the class info using classId
//                   const classInfo = classes.find((c) => c._id === t.classId);

//                   return (
//                     <div
//                       key={t._id}
//                       className="flex justify-between items-center p-3 rounded-lg bg-muted/50"
//                     >
//                       <div>
//                         <p className="font-medium text-sm">{t.subject}</p>
//                         <p className="text-xs text-muted-foreground">
//                           {classInfo
//                             ? `${classInfo.className} • ${classInfo.section}`
//                             : "Class info unavailable"}
//                         </p>
//                       </div>
//                       <span className="text-xs text-muted-foreground">
//                         {t.time}
//                       </span>
//                     </div>
//                   );
//                 })}

//               {!timetable.length && (
//                 <p className="text-sm text-muted-foreground">
//                   No schedule for today
//                 </p>
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


import { useEffect, useMemo, useState } from "react";

import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  GraduationCap,
  Users,
  BookOpen,
  CreditCard,
  Activity,
  Loader2,
} from "lucide-react";
import api from "@/api/api";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function StaffDashboard() {
  const schoolId = localStorage.getItem("schoolid");

  const [students, setStudents] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [fees, setFees] = useState<any[]>([]);
  const [timetable, setTimetable] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const today = days[new Date().getDay()];

  useEffect(() => {
    if (!schoolId) return;

    (async () => {
      try {
        setLoading(true);

        await Promise.all([
          loadStudents(),
          loadTeachers(),
          loadClasses(),
          loadFees(),
          loadTimetable(),
          loadActivities(),
        ]);
      } finally {
        setLoading(false);
      }
    })();
  }, [schoolId]);

  async function loadStudents() {
    const res = await api.get(`/students?schoolId=${schoolId}`);
    setStudents(res.data || []);
  }

  async function loadTeachers() {
    const res = await api.get(`/teachers/bySchool/${schoolId}`);
    setTeachers(res.data || []);
  }

  async function loadClasses() {
    const res = await api.get(`/classes/bySchool/${schoolId}`);
    setClasses(res.data || []);
  }

  async function loadFees() {
    const res = await api.get(`/fees/bySchool/${schoolId}`);
    setFees(res.data || []);
  }

  // Optional — customize based on your API
  async function loadTimetable() {
    try {
      const res = await api.get(`/timetable/bySchool/${schoolId}`);
      setTimetable(res.data || []);
    } catch {}
  }

  // Optional — recent activity placeholder
  async function loadActivities() {
    setActivities([
      {
        id: 1,
        message: "New student admission completed",
        timestamp: "2 mins ago",
      },
      { id: 2, message: "Fee payment received", timestamp: "10 mins ago" },
      { id: 3, message: "Class updated", timestamp: "1 hour ago" },
    ]);
  }

  // ==========================
  // DASHBOARD METRICS
  // ==========================
  const paidFees = fees
    .filter((f) => f.status === "paid")
    .reduce((s, f) => s + (f.amount || 0), 0);

  const todaySchedule = useMemo(() => {
    return timetable
      .filter((t) => t.day === today)
      .slice(0, 4);
  }, [timetable, today]);

  return (
    <div className="space-y-8">
      <div className="min-w-0">
        <h1 className="text-3xl font-bold font-heading truncate">
          Staff Dashboard
        </h1>
        <p className="text-muted-foreground mt-1 truncate">
          Welcome back! Here's your overview.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading dashboard...</span>
          </div>
        </div>
      ) : (
        <>
          {/* ================= CARDS ================= */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Students"
              value={students.length}
              icon={GraduationCap}
              variant="staff"
            />

            <StatCard
              title="Total Teachers"
              value={teachers.length}
              icon={Users}
              variant="staff"
            />

            <StatCard
              title="Classes"
              value={classes.length}
              icon={BookOpen}
              variant="staff"
            />

            <StatCard
              title="Fee Collection"
              value={`₹${paidFees.toLocaleString()}`}
              icon={CreditCard}
              variant="staff"
            />
          </div>

          {/* ================= RECENT ACTIVITY + TODAY ================= */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 truncate">
                  <Activity className="h-5 w-5 text-staff" />
                  Recent Activity
                </CardTitle>
              </CardHeader>

              <CardContent>
                {activities.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No recent activity
                  </p>
                ) : (
                  <div className="space-y-4">
                    {activities.map((a) => (
                      <div key={a.id} className="flex gap-3">
                        <div className="w-2 h-2 rounded-full bg-staff mt-2 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm" title={a.message}>
                            {truncate(a.message, 30)}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {a.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="truncate">Today's Schedule</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  {todaySchedule.map((t) => {
                    // Find the class info using classId
                    const classInfo = classes.find((c) => c._id === t.classId);

                    const classLabel = classInfo
                      ? `${classInfo.className} • ${classInfo.section}`
                      : "Class info unavailable";

                    return (
                      <div
                        key={t._id}
                        className="flex justify-between items-center gap-3 p-3 rounded-lg bg-muted/50"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-sm truncate" title={t.subject}>
                            {truncate(t.subject, 20)}
                          </p>
                          <p
                            className="text-xs text-muted-foreground truncate"
                            title={classLabel}
                          >
                            {truncate(classLabel, 25)}
                          </p>
                        </div>

                        <span className="text-xs text-muted-foreground shrink-0">
                          {truncate(t.time, 10)}
                        </span>
                      </div>
                    );
                  })}

                  {!todaySchedule.length && (
                    <p className="text-sm text-muted-foreground">
                      No schedule for today
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
