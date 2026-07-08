// // import { useEffect, useState } from "react";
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

// // export default function StudentTimetable() {
// //   // 👉 replace with logged-in student's Mongo _id
// //   const studentId = localStorage.getItem("studentId");

// //   const [timetable, setTimetable] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     async function loadTimetable() {
// //       try {
// //         const res = await api.get(`/timetable/byStudent/${studentId}`);
// //         const data = await res.data;
// //         setTimetable(data);
// //       } catch (err) {
// //         console.error("Failed to load timetable", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     loadTimetable();
// //   }, [studentId]);

// //   const getEntry = (day, time) =>
// //     timetable.find((t) => t.day === day && t.time === time);

// //   if (loading) return <p className="p-4">Loading timetable...</p>;

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h1 className="text-3xl font-bold font-heading">My Timetable</h1>
// //         <p className="text-muted-foreground mt-1">Weekly schedule</p>
// //       </div>

// //       <Card>
// //         <CardHeader>
// //           <CardTitle className="text-xl font-bold">Weekly Timetable</CardTitle>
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
// //                               {entry.teacherName || "Teacher"}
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
// import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
// import api from "@/api/api";

// const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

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
//   "16:35 - 17:20",
// ];

// export default function StudentTimetable() {
//   const studentId = localStorage.getItem("studentId");
//   const [timetable, setTimetable] = useState<any[]>([]);

//   useEffect(() => {
//     if (!studentId) return;
//     loadTimetable();
//   }, [studentId]);

//   async function loadTimetable() {
//     try {
//       const res = await api.get(`/timetable/byStudent/${studentId}`);
//       setTimetable(res.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   function getEntries(day: string, time: string) {
//     return timetable.filter((t) => t.day === day && t.time === time);
//   }

//   if (!studentId) return <p className="p-4">No student selected</p>;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl md:text-3xl font-bold font-heading">My Timetable</h1>
//         <p className="text-muted-foreground mt-1">Your weekly schedule</p>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle className="text-lg md:text-xl font-bold">Weekly Schedule</CardTitle>
//         </CardHeader>

//         <CardContent>

//           {/* DESKTOP TABLE */}
//           <div className="hidden md:block overflow-x-auto">
//             <div className="min-w-[900px] border rounded-lg shadow-sm">

//               {/* HEADER */}
//               <div className="grid grid-cols-7 bg-muted border-b">
//                 <div className="p-3 font-semibold text-sm border-r">Time</div>
//                 {days.map((day) => (
//                   <div
//                     key={day}
//                     className="p-3 text-center font-semibold text-sm border-r"
//                   >
//                     {day}
//                   </div>
//                 ))}
//               </div>

//               {/* ROWS */}
//               {timeSlots.map((time) => (
//                 <div
//                   key={time}
//                   className="grid grid-cols-7 border-b hover:bg-muted/30 transition"
//                 >
//                   <div className="p-3 border-r font-medium text-sm flex items-center">
//                     {time}
//                   </div>

//                   {days.map((day) => {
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
//                                 <p className="font-semibold text-sm">{first.subject}</p>
//                                 <p className="text-xs text-muted-foreground">{first.teacherName || "Teacher"}</p>
//                                 {first.room && <p className="text-xs">Room: {first.room}</p>}

//                                 {entries.length > 1 && (
//                                   <Badge className="absolute top-2 right-2">
//                                     +{entries.length - 1}
//                                   </Badge>
//                                 )}
//                               </div>
//                             )}
//                           </div>
//                         </PopoverTrigger>

//                         {entries.length > 0 && (
//                           <PopoverContent className="w-64">
//                             <p className="font-semibold text-sm mb-2">{day} — {time}</p>
//                             <div className="space-y-2">
//                               {entries.map((e, i) => (
//                                 <div key={i} className="border rounded-md p-2">
//                                   <p className="font-semibold text-sm">{e.subject}</p>
//                                   <p className="text-xs text-muted-foreground">{e.teacherName || "Teacher"}</p>
//                                   {e.room && <p className="text-xs">Room: {e.room}</p>}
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

//           {/* MOBILE VIEW */}
//           <div className="md:hidden space-y-4">
//             {days.map((day) => (
//               <Card key={day}>
//                 <CardHeader>
//                   <CardTitle className="text-base font-bold">{day}</CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-2">
//                   {timeSlots.map((time) => {
//                     const entries = getEntries(day, time);
//                     if (!entries.length) return null;

//                     return (
//                       <Popover key={day + time}>
//                         <PopoverTrigger asChild>
//                           <div className="p-3 border rounded-lg bg-primary/10 cursor-pointer relative">
//                             <p className="text-xs text-muted-foreground">{time}</p>
//                             <p className="font-semibold">{entries[0].subject}</p>
//                             <p className="text-xs text-muted-foreground">{entries[0].teacherName || "Teacher"}</p>

//                             {entries.length > 1 && (
//                               <Badge className="absolute top-2 right-2">+{entries.length - 1}</Badge>
//                             )}
//                           </div>
//                         </PopoverTrigger>
//                         <PopoverContent className="w-64">
//                           <p className="font-semibold text-sm mb-2">{day} — {time}</p>
//                           <div className="space-y-2">
//                             {entries.map((e, i) => (
//                               <div key={i} className="border rounded-md p-2">
//                                 <p className="font-semibold text-sm">{e.subject}</p>
//                                 <p className="text-xs text-muted-foreground">{e.teacherName || "Teacher"}</p>
//                                 {e.room && <p className="text-xs">Room: {e.room}</p>}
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
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import api from "@/api/api";
import { Loader2 } from "lucide-react";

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

// ✅ truncate helper: string(0,10)+"..."
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

export default function StudentTimetable() {
  const studentId = localStorage.getItem("studentId");
  const [timetable, setTimetable] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!studentId) return;
    loadTimetable();
  }, [studentId]);

  async function loadTimetable() {
    try {
      setLoading(true);
      const res = await api.get(`/timetable/byStudent/${studentId}`);
      setTimetable(res.data || []);
    } catch (err) {
      console.error(err);
      setTimetable([]);
    } finally {
      setLoading(false);
    }
  }

  function getEntries(day: string, time: string) {
    return timetable.filter((t) => t.day === day && t.time === time);
  }

  if (!studentId) return <p className="p-4">No student selected</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-heading">
          My Timetable
        </h1>
        <p className="text-muted-foreground mt-1">Your weekly schedule</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg md:text-xl font-bold">
            Weekly Schedule
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* ✅ Loading */}
          {loading ? (
            <div className="flex items-center justify-center py-14 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Loading timetable...
            </div>
          ) : timetable.length === 0 ? (
            <div className="text-center py-14 text-muted-foreground">
              No timetable entries found
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <div className="min-w-[900px] border rounded-lg shadow-sm">
                  {/* HEADER */}
                  <div className="grid grid-cols-7 bg-muted border-b sticky top-0 z-10">
                    <div className="p-3 font-semibold text-sm border-r">
                      Time
                    </div>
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
                    const isBreak =
                      time.includes("LUNCH") || time.includes("SNACK");

                    return (
                      <div
                        key={time}
                        className={cn(
                          "grid grid-cols-7 border-b transition",
                          isBreak ? "bg-amber-50" : "hover:bg-muted/30"
                        )}
                      >
                        {/* TIME COLUMN */}
                        <div className="p-3 border-r font-medium text-sm flex items-center">
                          {truncateText(time, 18)}
                        </div>

                        {/* CELLS */}
                        {days.map((day) => {
                          const entries = getEntries(day, time);
                          const first = entries[0];

                          // break cell
                          if (isBreak) {
                            return (
                              <div
                                key={day + time}
                                className="p-3 text-center text-xs font-semibold text-amber-700 border-r"
                              >
                                BREAK
                              </div>
                            );
                          }

                          return (
                            <Popover key={day + time}>
                              <PopoverTrigger asChild>
                                <div
                                  className={cn(
                                    "p-3 min-h-[80px] border-r rounded-sm cursor-pointer relative",
                                    entries.length
                                      ? "bg-primary/10 border-primary/40"
                                      : "bg-background hover:bg-muted/40"
                                  )}
                                >
                                  {entries.length === 0 && (
                                    <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                                      —
                                    </div>
                                  )}

                                  {entries.length > 0 && (
                                    <div className="space-y-0.5">
                                      <p
                                        className="font-semibold text-sm truncate"
                                        title={first.subject}
                                      >
                                        {truncateText(first.subject, 12)}
                                      </p>

                                      <p
                                        className="text-xs text-muted-foreground truncate"
                                        title={first.teacherName}
                                      >
                                        {truncateText(
                                          first.teacherName || "Teacher",
                                          12
                                        )}
                                      </p>

                                      {first.room && (
                                        <p
                                          className="text-xs truncate"
                                          title={first.room}
                                        >
                                          Room: {truncateText(first.room, 10)}
                                        </p>
                                      )}

                                      {entries.length > 1 && (
                                        <Badge className="absolute top-2 right-2 text-[10px] px-2 py-0.5">
                                          +{entries.length - 1}
                                        </Badge>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </PopoverTrigger>

                              {entries.length > 0 && (
                                <PopoverContent className="w-72">
                                  <p className="font-semibold text-sm mb-2">
                                    {day} — {time}
                                  </p>
                                  <div className="space-y-2">
                                    {entries.map((e, i) => (
                                      <div
                                        key={i}
                                        className="border rounded-md p-2 bg-white"
                                      >
                                        <p
                                          className="font-semibold text-sm truncate"
                                          title={e.subject}
                                        >
                                          {e.subject}
                                        </p>
                                        <p
                                          className="text-xs text-muted-foreground truncate"
                                          title={e.teacherName}
                                        >
                                          {e.teacherName || "Teacher"}
                                        </p>
                                        {e.room && (
                                          <p className="text-xs">
                                            Room: {e.room}
                                          </p>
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

              {/* MOBILE VIEW */}
              <div className="md:hidden space-y-4">
                {days.map((day) => (
                  <Card key={day}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-bold">
                        {day}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-2">
                      {timeSlots.map((time) => {
                        const entries = getEntries(day, time);

                        const isBreak =
                          time.includes("LUNCH") || time.includes("SNACK");

                        // show break as label (optional)
                        if (isBreak) {
                          return (
                            <div
                              key={day + time}
                              className="p-3 rounded-lg border bg-amber-50 text-amber-700 text-xs font-semibold text-center"
                            >
                              {time}
                            </div>
                          );
                        }

                        if (!entries.length) return null;

                        return (
                          <Popover key={day + time}>
                            <PopoverTrigger asChild>
                              <div className="p-3 border rounded-lg bg-primary/10 cursor-pointer relative">
                                <p className="text-xs text-muted-foreground">
                                  {truncateText(time, 18)}
                                </p>

                                <p
                                  className="font-semibold truncate"
                                  title={entries[0].subject}
                                >
                                  {truncateText(entries[0].subject, 14)}
                                </p>

                                <p
                                  className="text-xs text-muted-foreground truncate"
                                  title={entries[0].teacherName}
                                >
                                  {truncateText(
                                    entries[0].teacherName || "Teacher",
                                    14
                                  )}
                                </p>

                                {entries.length > 1 && (
                                  <Badge className="absolute top-2 right-2 text-[10px] px-2 py-0.5">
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
                                  <div
                                    key={i}
                                    className="border rounded-md p-2 bg-white"
                                  >
                                    <p className="font-semibold text-sm">
                                      {e.subject}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {e.teacherName || "Teacher"}
                                    </p>
                                    {e.room && (
                                      <p className="text-xs">Room: {e.room}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </PopoverContent>
                          </Popover>
                        );
                      })}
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
