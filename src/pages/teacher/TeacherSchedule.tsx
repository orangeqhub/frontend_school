// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { cn } from "@/lib/utils";
// // import api from "@/api/api";

// // const days = [
// //   "Monday",
// //   "Tuesday",
// //   "Wednesday",
// //   "Thursday",
// //   "Friday",
// //   "Saturday"
// // ];

// // const timeSlots = [
// //   "09:00 - 09:45",
// //   "09:45 - 10:30",
// //   "10:30 - 11:15",
// //   "11:15 - 12:00",
// //   "12:00 - 12:45",

// //   "LUNCH BREAK (13:00 - 14:00)",

// //   "14:00 - 14:45",
// //   "14:45 - 15:30",
// //   "15:30 - 16:15",

// //   "SNACK BREAK (16:15 - 16:35)",

// //   "16:35 - 17:20"
// // ];

// // export default function TeacherSchedule() {
// //   const teacherId = localStorage.getItem("teacherId");

// //   const [timetable, setTimetable] = useState<any[]>([]);

// //   useEffect(() => {
// //     if (!teacherId) return;
// //     loadTimetable();
// //   }, [teacherId]);

// //   async function loadTimetable() {
// //     try {
// //       const res = await api.get(`/timetable/byTeacher/${teacherId}`);
// //       setTimetable(res.data || []);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   }

// //   function getEntry(day: string, time: string) {
// //     return timetable.find((t) => t.day === day && t.time === time);
// //   }

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h1 className="text-3xl font-bold font-heading">My Schedule</h1>
// //         <p className="text-muted-foreground mt-1">
// //           Your weekly teaching timetable
// //         </p>
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle className="text-xl font-bold">Weekly Schedule</CardTitle>
// //         </CardHeader>

// //         <CardContent className="overflow-x-auto">
// //           <div className="min-w-[850px] border rounded-lg shadow-sm">
// //             {/* HEADER */}
// //             <div className="grid grid-cols-6 bg-muted border-b sticky top-0 z-10">
// //               <div className="p-3 font-semibold text-sm border-r">Time</div>

// //               {days.map((day) => (
// //                 <div
// //                   key={day}
// //                   className="p-3 font-semibold text-center text-sm border-r"
// //                 >
// //                   {day}
// //                 </div>
// //               ))}
// //             </div>

// //             {/* ROWS */}
// //             {timeSlots.map((time) => (
// //               <div
// //                 key={time}
// //                 className="grid grid-cols-6 border-b hover:bg-muted/40 transition"
// //               >
// //                 {/* TIME COLUMN */}
// //                 <div className="p-3 text-sm font-medium border-r flex items-center">
// //                   {time}
// //                 </div>

// //                 {/* DAY CELLS */}
// //                 {days.map((day) => {
// //                   const entry = getEntry(day, time);

// //                   return (
// //                     <div
// //                       key={day + time}
// //                       className={cn(
// //                         "p-3 min-h-[85px] border-r rounded-sm",
// //                         entry
// //                           ? "bg-primary/10 border-primary/30"
// //                           : "bg-background"
// //                       )}
// //                     >
// //                       {entry ? (
// //                         <div className="flex flex-col justify-between h-full">
// //                           <div>
// //                             <p className="font-semibold text-sm">
// //                               {entry.subject}
// //                             </p>

// //                             <p className="text-xs text-muted-foreground">
// //                               {entry.className || "Class"}
// //                             </p>

// //                             {entry.room && (
// //                               <p className="text-xs text-muted-foreground">
// //                                 Room: {entry.room}
// //                               </p>
// //                             )}
// //                           </div>
// //                         </div>
// //                       ) : (
// //                         <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
// //                           —
// //                         </div>
// //                       )}
// //                     </div>
// //                   );
// //                 })}
// //               </div>
// //             ))}
// //           </div>
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // }

// import { useEffect, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { cn } from "@/lib/utils";
// import { Badge } from "@/components/ui/badge";
// import {
//   Popover,
//   PopoverTrigger,
//   PopoverContent
// } from "@/components/ui/popover";

// import api from "@/api/api";

// const days = [
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday"
// ];

// const timeSlots = [
//   "09:00 - 09:45",
//   "09:45 - 10:30",
//   "10:30 - 11:15",
//   "11:15 - 12:00",
//   "12:00 - 12:45",

//   "LUNCH BREAK (13:00 - 14:00)",

//   "14:00 - 14:45",
//   "14:45 - 15:30",
//   "15:30 - 16:15",

//   "SNACK BREAK (16:15 - 16:35)",

//   "16:35 - 17:20"
// ];

// export default function TeacherSchedule() {

//   const teacherId = localStorage.getItem("teacherId");
//   const [timetable, setTimetable] = useState<any[]>([]);

//   useEffect(() => {
//     if (!teacherId) return;
//     loadTimetable();
//   }, [teacherId]);

//   async function loadTimetable() {
//     try {
//       const res = await api.get(`/timetable/byTeacher/${teacherId}`);
//       setTimetable(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   // 🔥 return all entries for same block
//   function getEntries(day: string, time: string) {
//     return timetable.filter(t => t.day === day && t.time === time);
//   }

//   return (
//     <div className="space-y-6">

//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold font-heading">
//           My Schedule
//         </h1>
//         <p className="text-muted-foreground mt-1">
//           Your weekly teaching timetable
//         </p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl font-bold">
//             Weekly Schedule
//           </CardTitle>
//         </CardHeader>

//         <CardContent>

//           {/* DESKTOP TABLE */}
//           <div className="hidden md:block overflow-x-auto">
//             <div className="min-w-[900px] border rounded-lg shadow-sm">

//               {/* HEADER */}
//               <div className="grid grid-cols-7 bg-muted border-b">
//                 <div className="p-3 font-semibold text-sm border-r">Time</div>
//                 {days.map(day => (
//                   <div
//                     key={day}
//                     className="p-3 text-center font-semibold text-sm border-r"
//                   >
//                     {day}
//                   </div>
//                 ))}
//               </div>

//               {/* ROWS */}
//               {timeSlots.map(time => (
//                 <div
//                   key={time}
//                   className="grid grid-cols-7 border-b hover:bg-muted/30 transition"
//                 >
//                   {/* TIME */}
//                   <div className="p-3 border-r font-medium text-sm flex items-center">
//                     {time}
//                   </div>

//                   {/* CELLS */}
//                   {days.map(day => {
//                     const entries = getEntries(day, time);
//                     const first = entries[0];

//                     return (
//                       <Popover key={day + time}>
//                         <PopoverTrigger asChild>

//                           <div
//                             className={cn(
//                               "p-3 min-h-[80px] border-r rounded-sm cursor-pointer relative",
//                               entries.length
//                                 ? "bg-primary/10 border-primary/40"
//                                 : "bg-background"
//                             )}
//                           >

//                             {entries.length === 0 && (
//                               <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
//                                 —
//                               </div>
//                             )}

//                             {entries.length > 0 && (
//                               <div>
//                                 <p className="font-semibold text-sm">
//                                   {first.subject}
//                                 </p>
//                                 <p className="text-xs text-muted-foreground">
//                                   {first.className}
//                                 </p>
//                                 {first.room && (
//                                   <p className="text-xs">
//                                     Room: {first.room}
//                                   </p>
//                                 )}

//                                 {/* +N BADGE */}
//                                 {entries.length > 1 && (
//                                   <Badge className="absolute top-2 right-2">
//                                     +{entries.length - 1}
//                                   </Badge>
//                                 )}
//                               </div>
//                             )}
//                           </div>
//                         </PopoverTrigger>

//                         {/* POPUP */}
//                         {entries.length > 0 && (
//                           <PopoverContent className="w-64">
//                             <p className="font-semibold text-sm mb-2">
//                               {day} — {time}
//                             </p>

//                             <div className="space-y-2">
//                               {entries.map((e, i) => (
//                                 <div
//                                   key={i}
//                                   className="border rounded-md p-2"
//                                 >
//                                   <p className="font-semibold text-sm">
//                                     {e.subject}
//                                   </p>
//                                   <p className="text-xs text-muted-foreground">
//                                     {e.className}
//                                   </p>

//                                   {e.room && (
//                                     <p className="text-xs">
//                                       Room: {e.room}
//                                     </p>
//                                   )}
//                                 </div>
//                               ))}
//                             </div>
//                           </PopoverContent>
//                         )}

//                       </Popover>
//                     );
//                   })}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* 📱 MOBILE VIEW */}
//           <div className="md:hidden space-y-4">

//             {days.map(day => (
//               <Card key={day}>
//                 <CardHeader>
//                   <CardTitle className="text-base font-bold">
//                     {day}
//                   </CardTitle>
//                 </CardHeader>

//                 <CardContent className="space-y-2">

//                   {timeSlots.map(time => {
//                     const entries = getEntries(day, time);

//                     if (entries.length === 0) return null;

//                     return (
//                       <Popover key={day + time}>
//                         <PopoverTrigger asChild>
//                           <div className="p-3 border rounded-lg bg-primary/10 cursor-pointer relative">

//                             <p className="text-xs text-muted-foreground">
//                               {time}
//                             </p>

//                             <p className="font-semibold">
//                               {entries[0].subject}
//                             </p>

//                             <p className="text-xs text-muted-foreground">
//                               {entries[0].className}
//                             </p>

//                             {entries.length > 1 && (
//                               <Badge className="absolute top-2 right-2">
//                                 +{entries.length - 1}
//                               </Badge>
//                             )}
//                           </div>
//                         </PopoverTrigger>

//                         <PopoverContent className="w-64">
//                           <p className="font-semibold text-sm mb-2">
//                             {day} — {time}
//                           </p>

//                           <div className="space-y-2">
//                             {entries.map((e, i) => (
//                               <div key={i} className="border rounded-md p-2">
//                                 <p className="font-semibold text-sm">
//                                   {e.subject}
//                                 </p>
//                                 <p className="text-xs text-muted-foreground">
//                                   {e.className}
//                                 </p>
//                                 {e.room && (
//                                   <p className="text-xs">
//                                     Room: {e.room}
//                                   </p>
//                                 )}
//                               </div>
//                             ))}
//                           </div>
//                         </PopoverContent>
//                       </Popover>
//                     );
//                   })}
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import api from "@/api/api";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const timeSlots = [
  "09:00 - 09:45",
  "09:45 - 10:30",
  "10:30 - 11:15",
  "11:15 - 12:00",
  "12:00 - 12:45",
  "LUNCH BREAK (13:00 - 14:00)",
  "14:00 - 14:45",
  "14:45 - 15:30",
  "15:30 - 16:15",
  "SNACK BREAK (16:15 - 16:35)",
  "16:35 - 17:20",
];

export default function TeacherSchedule() {
  const teacherId = localStorage.getItem("teacherId");
  const [timetable, setTimetable] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ truncation helper (your requested style)
  const truncateText = (text: any, len = 10) => {
    if (!text) return "";
    const str = String(text);
    return str.length > len ? str.substring(0, len) + "..." : str;
  };

  useEffect(() => {
    if (!teacherId) return;
    loadTimetable();
  }, [teacherId]);

  async function loadTimetable() {
    try {
      setLoading(true);
      const res = await api.get(`/timetable/byTeacher/${teacherId}`);
      setTimetable(res.data || []);
    } catch (err) {
      console.error(err);
      setTimetable([]);
    } finally {
      setLoading(false);
    }
  }

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await loadTimetable();
    } finally {
      setRefreshing(false);
    }
  };

  // 🔥 return all entries for same block
  function getEntries(day: string, time: string) {
    return timetable.filter((t) => t.day === day && t.time === time);
  }

  const isBreak = (time: string) => time.includes("LUNCH") || time.includes("SNACK");

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-heading">My Schedule</h1>
          <p className="text-muted-foreground mt-1">Your weekly teaching timetable</p>
        </div>

        <Button
          variant="outline"
          onClick={handleRefresh}
          disabled={loading || refreshing}
          className="w-full sm:w-auto"
        >
          <RefreshCw className={cn("mr-2 h-4 w-4", (loading || refreshing) && "animate-spin")} />
          {loading || refreshing ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg md:text-xl font-bold">Weekly Schedule</CardTitle>
        </CardHeader>

        <CardContent>
          {/* LOADING STATE */}
          {loading ? (
            <div className="text-center text-muted-foreground py-10">
              Loading timetable...
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <div className="min-w-[900px] border rounded-lg shadow-sm">
                  {/* HEADER */}
                  <div className="grid grid-cols-7 bg-muted border-b sticky top-0 z-10">
                    <div className="p-3 font-semibold text-sm border-r">Time</div>
                    {days.map((day) => (
                      <div
                        key={day}
                        className="p-3 text-center font-semibold text-sm border-r"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* ROWS */}
                  {timeSlots.map((time) => {
                    const breakRow = isBreak(time);

                    return (
                      <div
                        key={time}
                        className={cn(
                          "grid grid-cols-7 border-b transition",
                          breakRow ? "bg-amber-50" : "hover:bg-muted/30"
                        )}
                      >
                        {/* TIME */}
                        <div className="p-3 border-r font-medium text-sm flex items-center">
                          <span className="truncate" title={time}>
                            {time}
                          </span>
                        </div>

                        {/* CELLS */}
                        {days.map((day) => {
                          if (breakRow) {
                            return (
                              <div
                                key={day + time}
                                className="p-3 border-r flex items-center justify-center text-xs font-semibold text-amber-700"
                              >
                                BREAK
                              </div>
                            );
                          }

                          const entries = getEntries(day, time);
                          const first = entries[0];

                          return (
                            <Popover key={day + time}>
                              <PopoverTrigger asChild>
                                <div
                                  className={cn(
                                    "p-3 min-h-[80px] border-r rounded-sm cursor-pointer relative",
                                    "min-w-0",
                                    entries.length
                                      ? "bg-primary/10 border-primary/40"
                                      : "bg-background hover:bg-muted"
                                  )}
                                >
                                  {entries.length === 0 ? (
                                    <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                                      —
                                    </div>
                                  ) : (
                                    <div className="space-y-1">
                                      <p
                                        className="font-semibold text-sm truncate"
                                        title={first.subject}
                                      >
                                        {truncateText(first.subject, 16)}
                                      </p>

                                      <p
                                        className="text-xs text-muted-foreground truncate"
                                        title={first.className}
                                      >
                                        {truncateText(first.className, 18)}
                                      </p>

                                      {first.room && (
                                        <p
                                          className="text-xs truncate"
                                          title={first.room}
                                        >
                                          Room: {truncateText(first.room, 12)}
                                        </p>
                                      )}

                                      {/* +N BADGE */}
                                      {entries.length > 1 && (
                                        <Badge className="absolute top-2 right-2">
                                          +{entries.length - 1}
                                        </Badge>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </PopoverTrigger>

                              {/* POPUP */}
                              {entries.length > 0 && (
                                <PopoverContent className="w-72">
                                  <p className="font-semibold text-sm mb-2">
                                    {day} — {time}
                                  </p>

                                  <div className="space-y-2">
                                    {entries.map((e, i) => (
                                      <div key={i} className="border rounded-md p-2">
                                        <p className="font-semibold text-sm">
                                          {e.subject}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                          {e.className}
                                        </p>

                                        {e.room && (
                                          <p className="text-xs">Room: {e.room}</p>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </PopoverContent>
                              )}
                            </Popover>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 📱 MOBILE VIEW */}
              <div className="md:hidden space-y-4">
                {days.map((day) => (
                  <Card key={day}>
                    <CardHeader>
                      <CardTitle className="text-base font-bold">{day}</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2">
                      {timeSlots.map((time) => {
                        if (isBreak(time)) return null;

                        const entries = getEntries(day, time);
                        if (entries.length === 0) return null;

                        return (
                          <Popover key={day + time}>
                            <PopoverTrigger asChild>
                              <div className="p-3 border rounded-lg bg-primary/10 cursor-pointer relative">
                                <p className="text-xs text-muted-foreground truncate">
                                  {time}
                                </p>

                                <p className="font-semibold truncate" title={entries[0].subject}>
                                  {truncateText(entries[0].subject, 18)}
                                </p>

                                <p
                                  className="text-xs text-muted-foreground truncate"
                                  title={entries[0].className}
                                >
                                  {truncateText(entries[0].className, 18)}
                                </p>

                                {entries.length > 1 && (
                                  <Badge className="absolute top-2 right-2">
                                    +{entries.length - 1}
                                  </Badge>
                                )}
                              </div>
                            </PopoverTrigger>

                            <PopoverContent className="w-72">
                              <p className="font-semibold text-sm mb-2">
                                {day} — {time}
                              </p>

                              <div className="space-y-2">
                                {entries.map((e, i) => (
                                  <div key={i} className="border rounded-md p-2">
                                    <p className="font-semibold text-sm">{e.subject}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {e.className}
                                    </p>
                                    {e.room && <p className="text-xs">Room: {e.room}</p>}
                                  </div>
                                ))}
                              </div>
                            </PopoverContent>
                          </Popover>
                        );
                      })}

                      {/* If no classes that day */}
                      {timeSlots.every((t) => isBreak(t) || getEntries(day, t).length === 0) && (
                        <div className="text-center text-muted-foreground py-6 text-sm">
                          No classes scheduled
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
