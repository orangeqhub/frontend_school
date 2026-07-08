// import { useEffect, useState } from "react";
// import api from "@/api/api";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// import {
//   Download,
//   FileText,
//   School,
//   Users,
//   TrendingUp,
// } from "lucide-react";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   Legend,
// } from "recharts";

// export default function AdminReports() {
//   const [schools, setSchools] = useState([]);
//   const [staff, setStaff] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // ========= Load Data =========
//   const fetchData = async () => {
//     try {
//       setLoading(true);

//       const [schoolsRes, staffRes] = await Promise.all([
//         api.get("/schools"),
//         api.get("/staff"),
//       ]);

//       setSchools(schoolsRes.data);
//       setStaff(staffRes.data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // ========= Derived Metrics =========
//   const totalStudents = schools.reduce(
//     (sum, s) => sum + (s.studentsCount || 0),
//     0
//   );

//   const totalTeachers = schools.reduce(
//     (sum, s) => sum + (s.teachersCount || 0),
//     0
//   );

//   // Fake growth trend (for UI demo)
//   const growthData = [
//     { month: "Jan", schools: Math.max(1, schools.length - 2), staff: Math.max(1, staff.length - 4) },
//     { month: "Feb", schools: Math.max(1, schools.length - 1), staff: Math.max(1, staff.length - 3) },
//     { month: "Mar", schools: schools.length, staff: staff.length },
//   ];

//   const schoolPerformanceData =
//     schools.map((school) => ({
//       name: school.name?.split(" ")[0],
//       students: school.studentsCount || 0,
//       teachers: school.teachersCount || 0,
//     })) || [];

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Reports</h1>
//           <p className="text-muted-foreground mt-1">
//             System-wide analytics and reports
//           </p>
//         </div>

//         <Button>
//           <Download className="mr-2 h-4 w-4" />
//           Export Report
//         </Button>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <>
//           {/* SUMMARY CARDS */}
//           <div className="grid gap-4 md:grid-cols-4">

//             <Card>
//               <CardContent className="pt-6">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 rounded-full bg-admin/10">
//                     <School className="h-6 w-6 text-admin" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-muted-foreground">
//                       Total Schools
//                     </p>
//                     <p className="text-2xl font-bold">{schools.length}</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardContent className="pt-6">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 rounded-full bg-staff/10">
//                     <Users className="h-6 w-6 text-staff" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-muted-foreground">
//                       Office Staff
//                     </p>
//                     <p className="text-2xl font-bold">{staff.length}</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardContent className="pt-6">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 rounded-full bg-teacher/10">
//                     <TrendingUp className="h-6 w-6 text-teacher" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-muted-foreground">
//                       Total Students
//                     </p>
//                     <p className="text-2xl font-bold">
//                       {totalStudents.toLocaleString()}
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardContent className="pt-6">
//                 <div className="flex items-center gap-4">
//                   <div className="p-3 rounded-full bg-student/10">
//                     <FileText className="h-6 w-6 text-student" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-muted-foreground">
//                       Total Teachers
//                     </p>
//                     <p className="text-2xl font-bold">{totalTeachers}</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* TABS */}
//           <Tabs defaultValue="growth" className="space-y-4">
//             <TabsList>
//               <TabsTrigger value="growth">Growth Trends</TabsTrigger>
//               <TabsTrigger value="performance">School Performance</TabsTrigger>
//             </TabsList>

//             {/* GROWTH */}
//             <TabsContent value="growth">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Schools & Staff Growth</CardTitle>
//                 </CardHeader>

//                 <CardContent>
//                   <div className="h-80">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <LineChart data={growthData}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="month" />
//                         <YAxis />
//                         <Tooltip />
//                         <Legend />

//                         <Line
//                           type="monotone"
//                           dataKey="schools"
//                           stroke="hsl(0,72%,51%)"
//                           strokeWidth={2}
//                           name="Schools"
//                         />

//                         <Line
//                           type="monotone"
//                           dataKey="staff"
//                           stroke="hsl(271,81%,56%)"
//                           strokeWidth={2}
//                           name="Staff"
//                         />
//                       </LineChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             {/* PERFORMANCE */}
//             <TabsContent value="performance">
//               <Card>
//                 <CardHeader>
//                   <CardTitle>School Performance Comparison</CardTitle>
//                 </CardHeader>

//                 <CardContent>
//                   <div className="h-80">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart data={schoolPerformanceData}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="name" />
//                         <YAxis />
//                         <Tooltip />
//                         <Legend />

//                         <Bar
//                           dataKey="students"
//                           fill="hsl(217,91%,60%)"
//                           name="Students"
//                           radius={[4, 4, 0, 0]}
//                         />

//                         <Bar
//                           dataKey="teachers"
//                           fill="hsl(142,71%,45%)"
//                           name="Teachers"
//                           radius={[4, 4, 0, 0]}
//                         />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </>
//       )}
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import api from "@/api/api";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Download, FileText, School, Users, TrendingUp, Loader2 } from "lucide-react";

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
} from "recharts";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function AdminReports() {
  const [schools, setSchools] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // UI-only loading for export button (prevents double click)
  const [exporting, setExporting] = useState(false);

  // ========= Load Data =========
  const fetchData = async () => {
    try {
      setLoading(true);

      const [schoolsRes, staffRes] = await Promise.all([
        api.get("/schools"),
        api.get("/staff"),
      ]);

      setSchools(schoolsRes.data);
      setStaff(staffRes.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ========= Derived Metrics =========
  const totalStudents = schools.reduce(
    (sum, s) => sum + (s.studentsCount || 0),
    0
  );

  const totalTeachers = schools.reduce(
    (sum, s) => sum + (s.teachersCount || 0),
    0
  );

  // Fake growth trend (for UI demo)
  const growthData = useMemo(
    () => [
      {
        month: "Jan",
        schools: Math.max(1, schools.length - 2),
        staff: Math.max(1, staff.length - 4),
      },
      {
        month: "Feb",
        schools: Math.max(1, schools.length - 1),
        staff: Math.max(1, staff.length - 3),
      },
      { month: "Mar", schools: schools.length, staff: staff.length },
    ],
    [schools.length, staff.length]
  );

  const schoolPerformanceData =
    useMemo(
      () =>
        schools.map((school) => ({
          name: truncate(school.name?.split(" ")[0] || "School", 10),
          students: school.studentsCount || 0,
          teachers: school.teachersCount || 0,
        })) || [],
      [schools]
    );

  // ========= Export Report (UI only demo) =========
  const handleExport = async () => {
    if (exporting) return;
    try {
      setExporting(true);

      // ⚠️ Keeping your logic safe: no API added here.
      // You can connect this to your backend export later.
      await new Promise((r) => setTimeout(r, 800));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">Reports</h1>
          <p className="text-muted-foreground mt-1 truncate">
            System-wide analytics and reports
          </p>
        </div>

        <Button
          onClick={handleExport}
          disabled={loading || exporting}
          className="w-full sm:w-auto"
        >
          {exporting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          {exporting ? "Exporting..." : "Export Report"}
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading reports...</span>
          </div>
        </div>
      ) : (
        <>
          {/* SUMMARY CARDS */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-admin/10">
                    <School className="h-6 w-6 text-admin" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground truncate">
                      Total Schools
                    </p>
                    <p className="text-2xl font-bold">{schools.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-staff/10">
                    <Users className="h-6 w-6 text-staff" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground truncate">
                      Office Staff
                    </p>
                    <p className="text-2xl font-bold">{staff.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-teacher/10">
                    <TrendingUp className="h-6 w-6 text-teacher" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground truncate">
                      Total Students
                    </p>
                    <p className="text-2xl font-bold">
                      {totalStudents.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-student/10">
                    <FileText className="h-6 w-6 text-student" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground truncate">
                      Total Teachers
                    </p>
                    <p className="text-2xl font-bold">{totalTeachers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* TABS */}
          <Tabs defaultValue="growth" className="space-y-4">
            <TabsList className="w-full sm:w-auto overflow-x-auto">
              <TabsTrigger value="growth">Growth Trends</TabsTrigger>
              <TabsTrigger value="performance">School Performance</TabsTrigger>
            </TabsList>

            {/* GROWTH */}
            <TabsContent value="growth">
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="truncate">
                    Schools & Staff Growth
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={growthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />

                        <Line
                          type="monotone"
                          dataKey="schools"
                          stroke="hsl(0,72%,51%)"
                          strokeWidth={2}
                          name="Schools"
                        />

                        <Line
                          type="monotone"
                          dataKey="staff"
                          stroke="hsl(271,81%,56%)"
                          strokeWidth={2}
                          name="Staff"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* PERFORMANCE */}
            <TabsContent value="performance">
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="truncate">
                    School Performance Comparison
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={schoolPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />

                        <Bar
                          dataKey="students"
                          fill="hsl(217,91%,60%)"
                          name="Students"
                          radius={[4, 4, 0, 0]}
                        />

                        <Bar
                          dataKey="teachers"
                          fill="hsl(142,71%,45%)"
                          name="Teachers"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
