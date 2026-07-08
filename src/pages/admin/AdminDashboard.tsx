// import { useEffect, useState } from "react";
// import api from "@/api/api";

// import { StatCard } from "@/components/StatCard";
// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

// import {
//   School,
//   Users,
//   Activity,
//   TrendingUp,
//   Plus,
//   Eye,
//   Building2,
// } from "lucide-react";

// import { Link } from "react-router-dom";

// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   Legend,
// } from "recharts";

// export default function AdminDashboard() {
//   const [summary, setSummary] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   // =========================
//   // LOAD DATA
//   // =========================
//   const loadSummary = async () => {
//     try {
//       setLoading(true);

//       const res = await api.get("/dashboard/school-summary");

//       setSummary(res.data || []);
//     } catch (err) {
//       console.error("Dashboard API Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadSummary();
//   }, []);

//   // =========================
//   // METRICS
//   // =========================
//   const totalSchools = summary.length;

//   const activeSchools = summary.filter(
//     (s) => s.status?.toLowerCase() === "active"
//   ).length;

//   const totalStudents = summary.reduce(
//     (sum, s) => sum + (s.studentsCount || 0),
//     0
//   );

//   const totalStaff = summary.reduce(
//     (sum, s) => sum + (s.staffCount || 0),
//     0
//   );

//   // =========================
//   // PIE CHART
//   // =========================
//   const statusData = [
//     { name: "Active", value: activeSchools, color: "hsl(142,71%,45%)" },
//     {
//       name: "Inactive",
//       value: totalSchools - activeSchools,
//       color: "hsl(220,9%,46%)",
//     },
//   ];

//   // =========================
//   // BAR CHART
//   // =========================
//   const barData = summary.slice(0, 6).map((s) => ({
//     name: s.name?.split(" ")[0] || "School",
//     students: s.studentsCount || 0,
//     staff: s.staffCount || 0,
//   }));

//   return (
//     <div className="space-y-8">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Admin Dashboard</h1>
//           <p className="text-muted-foreground mt-1">
//             Overview of the entire system
//           </p>
//         </div>

//         <div className="flex gap-3">
//           <Button asChild variant="outline">
//             <Link to="/admin/office-staff">
//               <Users className="mr-2 h-4 w-4" />
//               Manage Staff
//             </Link>
//           </Button>

//           <Button asChild>
//             <Link to="/admin/schools">
//               <Plus className="mr-2 h-4 w-4" />
//               Add School
//             </Link>
//           </Button>
//         </div>
//       </div>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <>
//           {/* STATS */}
//           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//             <StatCard title="Total Schools" value={totalSchools} icon={School} variant="admin" />

//             <StatCard title="Active Schools" value={activeSchools} icon={Building2} variant="admin" />

//             <StatCard title="Total Staff" value={totalStaff} icon={Users} variant="admin" />

//             <StatCard title="Total Students" value={totalStudents.toLocaleString()} icon={TrendingUp} variant="admin" />
//           </div>

//           {/* CHARTS */}
//           <div className="grid gap-6 lg:grid-cols-2">
//             {/* PIE CHART */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>School Status Distribution</CardTitle>
//               </CardHeader>

//               <CardContent>
//                 <div className="h-64">
//                   <ResponsiveContainer>
//                     <PieChart>
//                       <Pie
//                         data={statusData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={60}
//                         outerRadius={95}
//                         dataKey="value"
//                       >
//                         {statusData.map((d, i) => (
//                           <Cell key={i} fill={d.color} />
//                         ))}
//                       </Pie>
//                       <Tooltip />
//                       <Legend />
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>

//             {/* BAR CHART */}
//             <Card>
//               <CardHeader>
//                 <CardTitle>Students & Staff per School</CardTitle>
//               </CardHeader>

//               <CardContent>
//                 <div className="h-64">
//                   <ResponsiveContainer>
//                     <BarChart data={barData}>
//                       <XAxis dataKey="name" />
//                       <YAxis />
//                       <Tooltip />
//                       <Legend />

//                       <Bar dataKey="students" fill="hsl(217,91%,60%)" />
//                       <Bar dataKey="staff" fill="hsl(271,81%,56%)" />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* RECENT SCHOOLS */}
//           <div className="grid gap-6 lg:grid-cols-3">
//             <Card className="lg:col-span-2">
//               <CardHeader className="flex flex-row items-center justify-between">
//                 <CardTitle>Recent Schools</CardTitle>

//                 <Button size="sm" variant="ghost" asChild>
//                   <Link to="/admin/schools">
//                     <Eye className="mr-2 h-4 w-4" />
//                     View All
//                   </Link>
//                 </Button>
//               </CardHeader>

//               <CardContent>
//                 <DataTable
//                   data={summary.slice(0, 5)}
//                   columns={[
//                     { key: "name", header: "School Name" },
//                     {
//                       key: "status",
//                       header: "Status",
//                       render: (row) => <StatusBadge status={row.status} />,
//                     },
//                     {
//                       key: "studentsCount",
//                       header: "Students",
//                     },
//                   ]}
//                   pageSize={5}
//                 />
//               </CardContent>
//             </Card>

//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Activity className="h-5 w-5 text-admin" />
//                   Recent Activity
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground">
//                   (Hook this to logs later)
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import api from "@/api/api";

import { StatCard } from "@/components/StatCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
  School,
  Users,
  Activity,
  TrendingUp,
  Plus,
  Eye,
  Building2,
  RefreshCcw,
  Loader2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function AdminDashboard() {
  const [summary, setSummary] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // LOAD DATA
  // =========================
  const loadSummary = async () => {
    try {
      setLoading(true);

      const res = await api.get("/dashboard/school-summary");

      setSummary(res.data || []);
    } catch (err) {
      console.error("Dashboard API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  // =========================
  // METRICS
  // =========================
  const totalSchools = summary.length;

  const activeSchools = summary.filter(
    (s) => s.status?.toLowerCase() === "active"
  ).length;

  const totalStudents = summary.reduce(
    (sum, s) => sum + (s.studentsCount || 0),
    0
  );

  const totalStaff = summary.reduce((sum, s) => sum + (s.staffCount || 0), 0);

  // =========================
  // PIE CHART
  // =========================
  const statusData = useMemo(
    () => [
      { name: "Active", value: activeSchools, color: "hsl(142,71%,45%)" },
      {
        name: "Inactive",
        value: totalSchools - activeSchools,
        color: "hsl(220,9%,46%)",
      },
    ],
    [activeSchools, totalSchools]
  );

  // =========================
  // BAR CHART
  // =========================
  const barData = useMemo(
    () =>
      summary.slice(0, 6).map((s) => ({
        name: truncate(s.name?.split(" ")[0] || "School", 10),
        students: s.studentsCount || 0,
        staff: s.staffCount || 0,
      })),
    [summary]
  );

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of the entire system
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <Button
            variant="outline"
            onClick={loadSummary}
            disabled={loading}
            className="w-full sm:w-auto"
          >
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <RefreshCcw className="mr-2 h-4 w-4" />
            )}
            Refresh
          </Button>

          <Button asChild variant="outline" disabled={loading} className="w-full sm:w-auto">
            <Link to="/admin/office-staff">
              <Users className="mr-2 h-4 w-4" />
              Manage Staff
            </Link>
          </Button>

          <Button asChild disabled={loading} className="w-full sm:w-auto">
            <Link to="/admin/schools">
              <Plus className="mr-2 h-4 w-4" />
              Add School
            </Link>
          </Button>
        </div>
      </div>

      {/* LOADING STATE */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading dashboard data...</span>
          </div>
        </div>
      ) : (
        <>
          {/* STATS */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Schools"
              value={totalSchools}
              icon={School}
              variant="admin"
            />

            <StatCard
              title="Active Schools"
              value={activeSchools}
              icon={Building2}
              variant="admin"
            />

            <StatCard
              title="Total Staff"
              value={totalStaff}
              icon={Users}
              variant="admin"
            />

            <StatCard
              title="Total Students"
              value={totalStudents.toLocaleString()}
              icon={TrendingUp}
              variant="admin"
            />
          </div>

          {/* CHARTS */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* PIE CHART */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="truncate">
                  School Status Distribution
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={95}
                        dataKey="value"
                      >
                        {statusData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* BAR CHART */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="truncate">
                  Students & Staff per School
                </CardTitle>
              </CardHeader>

              <CardContent>
                <div className="h-64 w-full">
                  <ResponsiveContainer>
                    <BarChart data={barData}>
                      <XAxis
                        dataKey="name"
                        tickMargin={8}
                        interval={0}
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis />
                      <Tooltip />
                      <Legend />

                      <Bar dataKey="students" fill="hsl(217,91%,60%)" />
                      <Bar dataKey="staff" fill="hsl(271,81%,56%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RECENT SCHOOLS */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2 overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <CardTitle className="truncate">Recent Schools</CardTitle>

                <Button size="sm" variant="ghost" asChild>
                  <Link to="/admin/schools">
                    <Eye className="mr-2 h-4 w-4" />
                    View All
                  </Link>
                </Button>
              </CardHeader>

              <CardContent>
                <DataTable
                  data={summary.slice(0, 5)}
                  columns={[
                    {
                      key: "name",
                      header: "School Name",
                      render: (row) => (
                        <span title={row?.name}>
                          {truncate(row?.name, 10)}
                        </span>
                      ),
                    },
                    {
                      key: "status",
                      header: "Status",
                      render: (row) => <StatusBadge status={row.status} />,
                    },
                    {
                      key: "studentsCount",
                      header: "Students",
                      render: (row) => (row?.studentsCount ?? 0).toLocaleString(),
                    },
                  ]}
                  pageSize={5}
                />
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 truncate">
                  <Activity className="h-5 w-5 text-admin" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  (Hook this to logs later)
                </p>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
