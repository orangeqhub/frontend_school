// // import { useEffect, useState } from "react";
// // import { StatCard } from "@/components/StatCard";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// // import { BookOpen, Clock, Users } from "lucide-react";
// // import api from "@/api/api";

// // export default function TeacherDashboard() {

// //   // 👉 replace with logged-in teacher _id
// //   const teacherId = localStorage.getItem("teacherId");

// //   const [data, setData] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {

// //     async function loadDashboard() {
// //       try {
// //         const res = await api.get(`/dashboard/teacher/${teacherId}`);
// //         const json = await res.data;
// //         localStorage.setItem("name",json.name)
// //         setData(json);
// //       } catch (err) {
// //         console.error("Dashboard Load Failed", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     loadDashboard();

// //   }, [teacherId]);

// //   if (loading) return <p className="p-6">Loading...</p>;
// //   if (!data) return <p className="p-6">No data found</p>;

// //   return (
// //     <div className="space-y-8">

// //       {/* HEADER */}
// //       <div className="flex items-center gap-4">
// //         <Avatar className="h-16 w-16">
// //           <AvatarFallback className="bg-teacher text-teacher-foreground text-xl">
// //             {data.initials || "T"}
// //           </AvatarFallback>
// //         </Avatar>

// //         <div>
// //           <h1 className="text-3xl font-bold font-heading">
// //             {data.name}
// //           </h1>

// //           <p className="text-muted-foreground">
// //             {data.subjects?.join(", ") || "Teacher"}
// //           </p>
// //         </div>
// //       </div>

// //       {/* STATS */}
// //       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

// //         <StatCard
// //           title="Today's Classes"
// //           value={data.todaysClasses?.length || 0}
// //           icon={BookOpen}
// //           variant="teacher"
// //         />

// //         <StatCard
// //           title="Total Classes"
// //           value={data.classes?.length || 0}
// //           icon={Clock}
// //           variant="teacher"
// //         />

// //         <StatCard
// //           title="Students"
// //           value={data.totalStudents || 0}
// //           icon={Users}
// //           variant="teacher"
// //         />
// //       </div>

// //       {/* CONTENT */}
// //       <div className="grid gap-6 lg:grid-cols-2">

// //         {/* TODAY'S SCHEDULE */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Today's Schedule</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             {data.todaysClasses?.length ? (
// //               <div className="space-y-3">
// //                 {data.todaysClasses.map((c, i) => (
// //                   <div
// //                     key={i}
// //                     className="flex justify-between items-center p-3 rounded-lg bg-teacher-muted"
// //                   >
// //                     <div>
// //                       <p className="font-medium">{c.subject}</p>
// //                       <p className="text-sm text-muted-foreground">
// //                         {(c.className || c.class) ?? "Class"} • {c.room}
// //                       </p>
// //                     </div>

// //                     <span className="text-sm font-medium">
// //                       {c.time}
// //                     </span>
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : (
// //               <p className="text-muted-foreground text-sm">
// //                 No classes today 🎉
// //               </p>
// //             )}
// //           </CardContent>
// //         </Card>

// //         {/* ASSIGNED CLASSES */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle>Assigned Classes</CardTitle>
// //           </CardHeader>

// //           <CardContent>
// //             {data.classes?.length ? (
// //               <div className="space-y-3">
// //                 {data.classes.map((c) => (
// //                   <div
// //                     key={c._id}
// //                     className="flex justify-between items-center p-3 rounded-lg bg-muted/50"
// //                   >
// //                     <div>
// //                       <p className="font-medium text-sm">
// //                         {c.className} - {c.section}
// //                       </p>
// //                       <p className="text-xs text-muted-foreground">
// //                         Strength: {c.strength || 0}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             ) : (
// //               <p className="text-muted-foreground text-sm">
// //                 No classes assigned yet.
// //               </p>
// //             )}
// //           </CardContent>
// //         </Card>

// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { StatCard } from "@/components/StatCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { BookOpen, Clock, Users, Loader2 } from "lucide-react";
// import api from "@/api/api";

// // ✅ truncate helper (string(0,10)+"...")
// const truncateText = (text: any, maxLen = 10) => {
//   if (!text) return "";
//   const str = String(text);
//   return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
// };

// export default function TeacherDashboard() {
//   // 👉 replace with logged-in teacher _id
//   const teacherId = localStorage.getItem("teacherId");

//   const [data, setData] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadDashboard() {
//       try {
//         const res = await api.get(`/dashboard/teacher/${teacherId}`);
//         const json = await res.data;

//         localStorage.setItem("name", json.name);
//         setData(json);
//       } catch (err) {
//         console.error("Dashboard Load Failed", err);
//         setData(null);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadDashboard();
//   }, [teacherId]);

//   // ✅ Better loading UI
//   if (loading) {
//     return (
//       <div className="p-6 flex items-center justify-center text-muted-foreground">
//         <Loader2 className="w-5 h-5 animate-spin mr-2" />
//         Loading dashboard...
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="p-6 text-center text-muted-foreground">
//         No data found
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//         <Avatar className="h-16 w-16 flex-shrink-0">
//           <AvatarFallback className="bg-teacher text-teacher-foreground text-xl font-bold">
//             {data.initials || "T"}
//           </AvatarFallback>
//         </Avatar>

//         <div className="min-w-0">
//           <h1 className="text-2xl sm:text-3xl font-bold font-heading truncate">
//             {truncateText(data.name, 25)}
//           </h1>

//           <p
//             className="text-muted-foreground text-sm sm:text-base truncate"
//             title={data.subjects?.join(", ") || "Teacher"}
//           >
//             {data.subjects?.length
//               ? truncateText(data.subjects.join(", "), 35)
//               : "Teacher"}
//           </p>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
//         <StatCard
//           title="Today's Classes"
//           value={data.todaysClasses?.length || 0}
//           icon={BookOpen}
//           variant="teacher"
//         />

//         <StatCard
//           title="Total Classes"
//           value={data.classes?.length || 0}
//           icon={Clock}
//           variant="teacher"
//         />

//         <StatCard
//           title="Students"
//           value={data.totalStudents || 0}
//           icon={Users}
//           variant="teacher"
//         />
//       </div>

//       {/* CONTENT */}
//       <div className="grid gap-6 lg:grid-cols-2">
//         {/* TODAY'S SCHEDULE */}
//         <Card className="shadow-sm">
//           <CardHeader>
//             <CardTitle className="text-lg font-semibold">
//               Today's Schedule
//             </CardTitle>
//           </CardHeader>

//           <CardContent>
//             {data.todaysClasses?.length ? (
//               <div className="space-y-3">
//                 {data.todaysClasses.map((c: any, i: number) => (
//                   <div
//                     key={i}
//                     className="flex justify-between items-center gap-4 p-3 rounded-lg bg-teacher-muted border border-teacher/10 hover:border-teacher/20 transition"
//                   >
//                     <div className="min-w-0 flex-1">
//                       <p
//                         className="font-medium text-sm sm:text-base truncate"
//                         title={c.subject}
//                       >
//                         {truncateText(c.subject, 18)}
//                       </p>

//                       <p className="text-xs sm:text-sm text-muted-foreground truncate">
//                         {truncateText((c.className || c.class) ?? "Class", 14)}
//                         {c.room ? ` • ${truncateText(c.room, 10)}` : ""}
//                       </p>
//                     </div>

//                     <span className="text-xs sm:text-sm font-medium flex-shrink-0">
//                       {truncateText(c.time, 14)}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-muted-foreground text-sm text-center py-6">
//                 No classes today 🎉
//               </p>
//             )}
//           </CardContent>
//         </Card>

//         {/* ASSIGNED CLASSES */}
//         <Card className="shadow-sm">
//           <CardHeader>
//             <CardTitle className="text-lg font-semibold">
//               Assigned Classes
//             </CardTitle>
//           </CardHeader>

//           <CardContent>
//             {data.classes?.length ? (
//               <div className="space-y-3">
//                 {data.classes.map((c: any) => (
//                   <div
//                     key={c._id}
//                     className="flex justify-between items-center gap-4 p-3 rounded-lg bg-muted/40 border hover:bg-muted/60 transition"
//                   >
//                     <div className="min-w-0 flex-1">
//                       <p
//                         className="font-medium text-sm truncate"
//                         title={`${c.className} - ${c.section}`}
//                       >
//                         {truncateText(`${c.className} - ${c.section}`, 18)}
//                       </p>

//                       <p className="text-xs text-muted-foreground">
//                         Strength: {c.strength || 0}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-muted-foreground text-sm text-center py-6">
//                 No classes assigned yet.
//               </p>
//             )}
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { BookOpen, Clock, Users, Loader2, CheckCircle, MapPin } from "lucide-react";
import api from "@/api/api";

/* ================= HELPERS ================= */

const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

function getDistanceFromSchool(
  schoolLat: number,
  schoolLng: number,
  teacherLat: number,
  teacherLng: number
) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371000;

  const dLat = toRad(teacherLat - schoolLat);
  const dLng = toRad(teacherLng - schoolLng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(schoolLat)) *
      Math.cos(toRad(teacherLat)) *
      Math.sin(dLng / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const dist = R * c;

  return {
    meters: Math.round(dist),
    allowed: dist <= 500,
  };
}

/* ================= COMPONENT ================= */

export default function TeacherDashboard() {
  const teacherId = localStorage.getItem("teacherId");
  const schoolId = localStorage.getItem("schoolid");

  const [data, setData] = useState<any>(null);
  const [loadingDashboard, setLoadingDashboard] = useState(true);

  // 🔥 location states
  const [checkingLocation, setCheckingLocation] = useState(true);
  const [allowed, setAllowed] = useState(false);
  const [distance, setDistance] = useState<number | null>(null);
  const [teacherCoords, setTeacherCoords] = useState<{ lat: number; lng: number } | null>(null);

  // 🔥 check-in states
  const [checkingToday, setCheckingToday] = useState(true);
  const [checkedInToday, setCheckedInToday] = useState(false);
  const [checkinData, setCheckinData] = useState<any>(null);
  const [submittingCheckin, setSubmittingCheckin] = useState(false);

  const date = useMemo(() => new Date().toISOString().split("T")[0], []);

  /* ================= LOAD DASHBOARD ================= */

  useEffect(() => {
    if (!teacherId) return;

    async function loadDashboard() {
      try {
        setLoadingDashboard(true);
        const res = await api.get(`/dashboard/teacher/${teacherId}`);
        const json = await res.data;
        localStorage.setItem("name", json.name);
        setData(json);
      } catch (err) {
        console.error("Dashboard Load Failed", err);
        setData(null);
      } finally {
        setLoadingDashboard(false);
      }
    }

    loadDashboard();
  }, [teacherId]);

  /* ================= VERIFY LOCATION ================= */

  async function verifyTeacherLocation() {
    if (!schoolId) return;

    try {
      setCheckingLocation(true);

      // 1) get school location
      const res = await api.get(`/schools/${schoolId}/location`);
      const { lat, lng } = res.data;

      // 2) get teacher current location
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const teacherLat = pos.coords.latitude;
          const teacherLng = pos.coords.longitude;

          setTeacherCoords({ lat: teacherLat, lng: teacherLng });

          const r = getDistanceFromSchool(lat, lng, teacherLat, teacherLng);
          setDistance(r.meters);
          setAllowed(r.allowed);
          setCheckingLocation(false);
        },
        () => {
          toast({ title: "Location permission denied", variant: "destructive" });
          setAllowed(false);
          setCheckingLocation(false);
        },
        { enableHighAccuracy: true }
      );
    } catch (err) {
      console.error("Location check failed", err);
      setAllowed(false);
      setCheckingLocation(false);
    }
  }

  useEffect(() => {
    verifyTeacherLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schoolId]);

  /* ================= CHECK TODAY CHECK-IN ================= */

  async function loadTodayCheckin() {
    if (!teacherId) return;

    try {
      setCheckingToday(true);
      const res = await api.get(`/teacher-attendance/today/${teacherId}`);
      setCheckedInToday(!!res.data?.checkedIn);
      setCheckinData(res.data?.data || null);
    } catch (err) {
      console.error("Today checkin fetch failed", err);
      setCheckedInToday(false);
      setCheckinData(null);
    } finally {
      setCheckingToday(false);
    }
  }

  useEffect(() => {
    loadTodayCheckin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherId]);

  /* ================= SUBMIT CHECK-IN ================= */

  async function handleCheckIn() {
    if (!teacherId || !schoolId) {
      toast({ title: "Missing teacherId / schoolId", variant: "destructive" });
      return;
    }

    if (checkingLocation) {
      toast({ title: "Checking your location... please wait" });
      return;
    }

    if (!allowed) {
      toast({ title: "You are outside school premises", variant: "destructive" });
      return;
    }

    if (!teacherCoords) {
      toast({ title: "Teacher location not available", variant: "destructive" });
      return;
    }

    try {
      setSubmittingCheckin(true);

      const res = await api.post("/teacher-attendance/checkin", {
        schoolId,
        teacherId,
        teacherLat: teacherCoords.lat,
        teacherLng: teacherCoords.lng,
      });

      toast({ title: res.data?.message || "Checked in successfully ✅" });

      // refresh today status
      await loadTodayCheckin();
    } catch (err: any) {
      console.error("Check-in failed", err);

      const msg =
        err?.response?.data?.message || "Check-in failed. Try again.";

      toast({ title: msg, variant: "destructive" });
    } finally {
      setSubmittingCheckin(false);
    }
  }

  /* ================= UI STATES ================= */

  const isLoading = loadingDashboard;
  const canCheckIn =
    !isLoading &&
    !checkingLocation &&
    !checkingToday &&
    allowed &&
    !checkedInToday &&
    !submittingCheckin;

  /* ================= RENDER ================= */

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin mr-2" />
        Loading dashboard...
      </div>
    );
  }

  if (!data) {
    return <div className="p-6 text-center text-muted-foreground">No data found</div>;
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 flex-shrink-0">
            <AvatarFallback className="bg-teacher text-teacher-foreground text-xl font-bold">
              {data.initials || "T"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold font-heading truncate">
              {truncateText(data.name, 25)}
            </h1>

            <p
              className="text-muted-foreground text-sm sm:text-base truncate"
              title={data.subjects?.join(", ") || "Teacher"}
            >
              {data.subjects?.length
                ? truncateText(data.subjects.join(", "), 35)
                : "Teacher"}
            </p>

            {/* Location Status */}
            <div className="flex items-center gap-2 mt-1 text-sm">
              <MapPin className="w-4 h-4" />

              {checkingLocation ? (
                <span className="text-muted-foreground">Checking location...</span>
              ) : allowed ? (
                <span className="text-green-600 font-medium">
                  Inside School ({distance ?? 0}m)
                </span>
              ) : (
                <span className="text-red-600 font-medium">
                  Outside School ({distance ?? 0}m)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* CHECK-IN BUTTON */}
        <div className="w-full sm:w-auto">
          <Button
            onClick={handleCheckIn}
            disabled={!canCheckIn}
            className="w-full sm:w-auto"
          >
            {submittingCheckin ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Checking in...
              </>
            ) : checkedInToday ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Checked In ✅
              </>
            ) : (
              "I am in"
            )}
          </Button>

          {/* Show check-in time */}
          {checkedInToday && checkinData?.createdAtTime && (
            <p className="text-xs text-muted-foreground mt-2 text-center sm:text-left">
              Checked in at: <span className="font-medium">{checkinData.createdAtTime}</span>
            </p>
          )}
        </div>
      </div>

      {/* STATS */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Classes"
          value={data.todaysClasses?.length || 0}
          icon={BookOpen}
          variant="teacher"
        />

        <StatCard
          title="Total Classes"
          value={data.classes?.length || 0}
          icon={Clock}
          variant="teacher"
        />

        <StatCard
          title="Students"
          value={data.totalStudents || 0}
          icon={Users}
          variant="teacher"
        />
      </div>

      {/* CONTENT */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* TODAY'S SCHEDULE */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Today's Schedule</CardTitle>
          </CardHeader>

          <CardContent>
            {data.todaysClasses?.length ? (
              <div className="space-y-3">
                {data.todaysClasses.map((c: any, i: number) => (
                  <div
                    key={i}
                    className="flex justify-between items-center gap-4 p-3 rounded-lg bg-teacher-muted border border-teacher/10 hover:border-teacher/20 transition"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm sm:text-base truncate" title={c.subject}>
                        {truncateText(c.subject, 18)}
                      </p>

                      <p className="text-xs sm:text-sm text-muted-foreground truncate">
                        {truncateText((c.className || c.class) ?? "Class", 14)}
                        {c.room ? ` • ${truncateText(c.room, 10)}` : ""}
                      </p>
                    </div>

                    <span className="text-xs sm:text-sm font-medium flex-shrink-0">
                      {truncateText(c.time, 14)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-6">
                No classes today 🎉
              </p>
            )}
          </CardContent>
        </Card>

        {/* ASSIGNED CLASSES */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Assigned Classes</CardTitle>
          </CardHeader>

          <CardContent>
            {data.classes?.length ? (
              <div className="space-y-3">
                {data.classes.map((c: any) => (
                  <div
                    key={c._id}
                    className="flex justify-between items-center gap-4 p-3 rounded-lg bg-muted/40 border hover:bg-muted/60 transition"
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className="font-medium text-sm truncate"
                        title={`${c.className} - ${c.section}`}
                      >
                        {truncateText(`${c.className} - ${c.section}`, 18)}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        Strength: {c.strength || 0}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-6">
                No classes assigned yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Footer info */}
      <div className="text-xs text-muted-foreground text-center">
        Date: <span className="font-medium">{date}</span>
      </div>
    </div>
  );
}
