// import { useEffect, useState } from "react";
// import axios from "axios";
// import { StatCard } from "@/components/StatCard";
// import { StatusBadge } from "@/components/StatusBadge";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { CreditCard, CheckCircle, Clock } from "lucide-react";
// import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
// import api from "@/api/api";

// export default function StudentFees() {

//   const studentId = localStorage.getItem("studentId");

//   const [fees, setFees] = useState<any[]>([]);

//   async function loadFees() {
//     if (!studentId) return;

//     const res = await api.get(
//       `/fees/byStudent/${studentId}`
//     );

//     setFees(res.data || []);
//   }

//   useEffect(() => {
//     loadFees();
//   }, [studentId]);

//   // ------------ CALCULATIONS -------------
//   const totalFees = fees.reduce((s, f) => s + f.amount, 0);

//   const paidFees = fees
//     .filter(f => f.status === "paid")
//     .reduce((s, f) => s + f.amount, 0);

//   const pendingFees = totalFees - paidFees;

//   const chartData = [
//     { name: "Paid", value: paidFees || 0, color: "hsl(142, 71%, 45%)" },
//     { name: "Pending", value: pendingFees || 1, color: "hsl(38, 92%, 50%)" }
//   ];

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-3xl font-bold font-heading">My Fees</h1>
//         <p className="text-muted-foreground mt-1">
//           View your fee status and payment history
//         </p>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-3">
//         <StatCard
//           title="Total Fees"
//           value={`₹${totalFees.toLocaleString()}`}
//           icon={CreditCard}
//           variant="student"
//         />
//         <StatCard
//           title="Paid"
//           value={`₹${paidFees.toLocaleString()}`}
//           icon={CheckCircle}
//           variant="teacher"
//         />
//         <StatCard
//           title="Pending"
//           value={`₹${pendingFees.toLocaleString()}`}
//           icon={Clock}
//           variant="staff"
//         />
//       </div>

//       {/* TABLE + CHART */}
//       <div className="grid gap-6 lg:grid-cols-2">

//         {/* PAYMENT HISTORY */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Payment History</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {fees.map(f => (
//                 <div
//                   key={f._id}
//                   className="flex items-center justify-between p-4 rounded-lg border"
//                 >
//                   <div>
//                     <p className="font-medium">{f.feeType}</p>
//                     <p className="text-sm text-muted-foreground">
//                       Due: {f.dueDate?.slice(0, 10)}
//                     </p>
//                   </div>

//                   <div className="text-right">
//                     <p className="font-bold">
//                       ₹{f.amount.toLocaleString()}
//                     </p>
//                     <StatusBadge status={f.status} />
//                   </div>
//                 </div>
//               ))}

//               {fees.length === 0 && (
//                 <p className="text-muted-foreground text-center py-10">
//                   No fee records found
//                 </p>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* SUMMARY PIE */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Fee Summary</CardTitle>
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

import { useEffect, useMemo, useRef, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle, Clock, Loader2, RefreshCw } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import api from "@/api/api";

// ✅ truncate helper (string(0,10)+"...")
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

// ✅ safe money formatter
const formatINR = (value: number) => {
  const num = Number(value || 0);
  return `₹${num.toLocaleString("en-IN")}`;
};

export default function StudentFees() {
  const studentId = localStorage.getItem("studentId");

  const [fees, setFees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // prevents double fetch in strict mode / fast refresh
  const didLoadRef = useRef(false);

  async function loadFees() {
    if (!studentId) return;

    const res = await api.get(`/fees/byStudent/${studentId}`);
    setFees(res.data || []);
  }

  // ✅ initial load (with loading UI)
  useEffect(() => {
    if (!studentId) {
      setLoading(false);
      return;
    }

    if (didLoadRef.current) return;
    didLoadRef.current = true;

    (async () => {
      try {
        setLoading(true);
        await loadFees();
      } catch (err) {
        console.error("Failed to load fees", err);
        setFees([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [studentId]);

  // ✅ optional refresh button (prevents double taps)
  const handleRefresh = async () => {
    if (refreshing) return;
    try {
      setRefreshing(true);
      await loadFees();
    } catch (err) {
      console.error("Refresh failed", err);
    } finally {
      setRefreshing(false);
    }
  };

  // ------------ CALCULATIONS -------------
  const totalFees = useMemo(() => {
    return fees.reduce((s, f) => s + Number(f.amount || 0), 0);
  }, [fees]);

  const paidFees = useMemo(() => {
    return fees
      .filter((f) => f.status === "paid")
      .reduce((s, f) => s + Number(f.amount || 0), 0);
  }, [fees]);

  const pendingFees = useMemo(() => totalFees - paidFees, [totalFees, paidFees]);

  const chartData = useMemo(() => {
    // if total is 0, show both as 0 safely
    return [
      { name: "Paid", value: paidFees || 0, color: "hsl(142, 71%, 45%)" },
      { name: "Pending", value: pendingFees || 0, color: "hsl(38, 92%, 50%)" },
    ];
  }, [paidFees, pendingFees]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading fees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold font-heading">My Fees</h1>
          <p className="text-muted-foreground mt-1">
            View your fee status and payment history
          </p>
        </div>

        {/* Optional Refresh Button (prevents double click) */}
        <Button
          variant="outline"
          onClick={handleRefresh}
          disabled={refreshing}
          className="w-full sm:w-auto"
        >
          {refreshing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refreshing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </>
          )}
        </Button>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Fees"
          value={formatINR(totalFees)}
          icon={CreditCard}
          variant="student"
        />
        <StatCard
          title="Paid"
          value={formatINR(paidFees)}
          icon={CheckCircle}
          variant="teacher"
        />
        <StatCard
          title="Pending"
          value={formatINR(pendingFees)}
          icon={Clock}
          variant="staff"
        />
      </div>

      {/* TABLE + CHART */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* PAYMENT HISTORY */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              {fees.map((f) => (
                <div
                  key={f._id}
                  className="flex items-start sm:items-center justify-between gap-3 p-4 rounded-lg border hover:bg-muted/30 transition"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium truncate" title={f.feeType}>
                      {truncateText(f.feeType, 18)}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      Due: {f.dueDate?.slice(0, 10) || "—"}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="font-bold">{formatINR(f.amount)}</p>
                    <div className="mt-1 flex justify-end">
                      <StatusBadge status={f.status} />
                    </div>
                  </div>
                </div>
              ))}

              {fees.length === 0 && (
                <p className="text-muted-foreground text-center py-10">
                  No fee records found
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* SUMMARY PIE */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Summary</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                    labelLine={false}
                  >
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Small helper text */}
            <p className="text-xs text-muted-foreground text-center mt-2">
              Paid vs Pending breakdown
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
