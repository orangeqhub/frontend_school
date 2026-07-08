// // // import { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { Button } from "@/components/ui/button";
// // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // // import { Checkbox } from "@/components/ui/checkbox";
// // // import { toast } from "@/hooks/use-toast";
// // // import { CheckCircle } from "lucide-react";
// // // import api from "@/api/api";

// // // export default function TeacherMarkAttendance() {

// // //   const schoolId = localStorage.getItem("schoolid");
// // //   const teacherId = localStorage.getItem("teacherId");

// // //   const [classes, setClasses] = useState<any[]>([]);
// // //   const [students, setStudents] = useState<any[]>([]);
// // //   const [selectedClassId, setSelectedClassId] = useState("");
// // //   const [date] = useState(new Date().toISOString().split("T")[0]);

// // //   const [attendance, setAttendance] = useState<Record<
// // //     string,
// // //     { morning: boolean; afternoon: boolean }
// // //   >>({});

// // //   const [allowed, setAllowed] = useState(false);
// // //   const [distance, setDistance] = useState<number | null>(null);
// // //   const [checking, setChecking] = useState(true);

// // //   // ============================
// // //   // GEO CHECK
// // //   // ============================
// // //   useEffect(() => {
// // //     if (!schoolId) return;
// // //     verifyTeacherLocation();
// // //   }, [schoolId]);

// // //   function getDistanceFromSchool(schoolLat, schoolLng, teacherLat, teacherLng) {
// // //   const toRad = (value) => (value * Math.PI) / 180;

// // //   const R = 6371000; // Earth's radius in meters
// // //   const dLat = toRad(teacherLat - schoolLat);
// // //   const dLng = toRad(teacherLng - schoolLng);

// // //   const a =
// // //     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
// // //     Math.cos(toRad(schoolLat)) *
// // //       Math.cos(toRad(teacherLat)) *
// // //       Math.sin(dLng / 2) *
// // //       Math.sin(dLng / 2);

// // //   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

// // //   const distance = R * c; // distance in meters

// // //   const isWithin500m = distance <= 500;

// // //   return {
// // //     distanceInMeters: Math.round(distance),
// // //     isWithin500m,
// // //   };
// // // }


// // //   async function verifyTeacherLocation() {
// // //     try {
// // //       setChecking(true);

// // //       const school = await api.get(
// // //         `/schools/${schoolId}/location`
// // //       );

// // //       const { lat: schoolLat, lng: schoolLng } = school.data;

// // //       if (!navigator.geolocation) {
// // //         toast({ title: "Location not supported" });
// // //         setAllowed(false);
// // //         return;
// // //       }

// // //       navigator.geolocation.getCurrentPosition(
// // //         async position => {

// // //           const teacherLat = position.coords.latitude;
// // //           const teacherLng = position.coords.longitude;

// // //           const res = await getDistanceFromSchool(schoolLat, schoolLng, teacherLat, teacherLng);

// // //           setDistance(res.distanceInMeters);
// // //           setAllowed(res.isWithin500m);
// // //           setChecking(false);
// // //         },
// // //         err => {
// // //           toast({ title: "Location permission denied" });
// // //           setAllowed(false);
// // //           setChecking(false);
// // //         },
// // //         { enableHighAccuracy: true }
// // //       );
// // //     } catch (err) {
// // //       console.log(err);
// // //       setAllowed(false);
// // //       setChecking(false);
// // //     }
// // //   }

// // //   // ============================
// // //   // LOAD CLASSES
// // //   // ============================
// // //   useEffect(() => {
// // //     if (!teacherId) return;
// // //     api
// // //       .get(`/classes/Byteacher/${teacherId}`)
// // //       .then(res => setClasses(res.data || []));
// // //   }, [teacherId]);

// // //   // ============================
// // //   // LOAD STUDENTS
// // //   // ============================
// // //   useEffect(() => {
// // //     if (!selectedClassId) return;

// // //     api
// // //       .get(`/students?classId=${selectedClassId}`)
// // //       .then(res => setStudents(res.data || []));

// // //   }, [selectedClassId]);

// // //   // ============================
// // //   // TOGGLE
// // //   // ============================
// // //   function toggle(id: string, session:"morning"|"afternoon"){
// // //     setAttendance(prev => ({
// // //       ...prev,
// // //       [id]: { 
// // //         ...prev[id],
// // //         [session]: !prev[id]?.[session]
// // //       }
// // //     }));
// // //   }

// // //   // ============================
// // //   // SUBMIT
// // //   // ============================
// // //   async function submit() {

// // //     if (!allowed) {
// // //       toast({ title:"Not in school zone", description:"Move closer to school"});
// // //       return;
// // //     }

// // //     await api.post("/attendance",{
// // //       schoolId,
// // //       classId:selectedClassId,
// // //       date,
// // //       records: students.map(s=>({
// // //         studentId:s._id,
// // //         morning: attendance[s._id]?.morning?"present":"absent",
// // //         afternoon: attendance[s._id]?.afternoon?"present":"absent"
// // //       }))
// // //     });

// // //     toast({ title:"Attendance Saved" });
// // //   }

// // //   return (
// // //     <div className="space-y-6">

// // //       <div className="flex justify-between">
// // //         <div>
// // //           <h1 className="text-3xl font-bold font-heading">
// // //             Mark Attendance
// // //           </h1>
// // //           <p className="text-muted-foreground">
// // //             Morning & Afternoon tracking
// // //           </p>

// // //           {checking ? (
// // //             <p className="text-sm text-muted-foreground mt-2">
// // //               Checking your location…
// // //             </p>
// // //           ) : allowed ? (
// // //             <p className="text-sm text-green-600 mt-2">
// // //               You are inside school zone ({Math.round(distance||0)}m)
// // //             </p>
// // //           ) : (
// // //             <p className="text-sm text-red-600 mt-2">
// // //               Outside school zone ({Math.round(distance||0)}m)
// // //             </p>
// // //           )}
// // //         </div>

// // //         <Select value={selectedClassId} onValueChange={setSelectedClassId}>
// // //           <SelectTrigger className="w-60">
// // //             <SelectValue placeholder="Select Class" />
// // //           </SelectTrigger>
// // //           <SelectContent>
// // //             {classes.map(c=>(
// // //               <SelectItem key={c._id} value={c._id}>
// // //                 {c.className} - {c.section}
// // //               </SelectItem>
// // //             ))}
// // //           </SelectContent>
// // //         </Select>
// // //       </div>

// // //       <Card>
// // //         <CardHeader>
// // //           <CardTitle>{date}</CardTitle>
// // //         </CardHeader>

// // //         <CardContent>
// // //           {!allowed ? (
// // //             <p className="text-center text-red-600 py-10">
// // //               You must be inside the school campus to mark attendance
// // //             </p>
// // //           ) : students.length === 0 ? (
// // //             <p className="text-center py-10 text-muted-foreground">
// // //               Select a class
// // //             </p>
// // //           ) : (
// // //             <>
// // //             {students.map(s=>(
// // //               <div key={s._id}
// // //                 className="flex justify-between border p-3 rounded mb-2">
                
// // //                 <span>{s.name}</span>

// // //                 <div className="flex gap-6">
// // //                   <label className="flex gap-2">
// // //                     <Checkbox 
// // //                       checked={attendance[s._id]?.morning || false}
// // //                       onCheckedChange={()=>toggle(s._id,"morning")}
// // //                     />
// // //                     Morning
// // //                   </label>

// // //                   <label className="flex gap-2">
// // //                     <Checkbox 
// // //                       checked={attendance[s._id]?.afternoon || false}
// // //                       onCheckedChange={()=>toggle(s._id,"afternoon")}
// // //                     />
// // //                     Afternoon
// // //                   </label>
// // //                 </div>
// // //               </div>
// // //             ))}

// // //             <Button onClick={submit} className="w-full mt-4">
// // //               <CheckCircle className="mr-2 h-4 w-4"/>
// // //               Submit
// // //             </Button>
// // //             </>
// // //           )}
// // //         </CardContent>
// // //       </Card>
// // //     </div>
// // //   );
// // // }

// //   import { useEffect, useState } from "react";
// //   import axios from "axios";
// //   import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// //   import { Button } from "@/components/ui/button";
// //   import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// //   import { Checkbox } from "@/components/ui/checkbox";
// //   import { toast } from "@/hooks/use-toast";
// //   import { CheckCircle } from "lucide-react";
// //   import api from "@/api/api";

// //   export default function TeacherMarkAttendance() {

// //     const schoolId = localStorage.getItem("schoolid");
// //     const teacherId = localStorage.getItem("teacherId");

// //     const [classes, setClasses] = useState<any[]>([]);
// //     const [students, setStudents] = useState<any[]>([]);
// //     const [selectedClassId, setSelectedClassId] = useState("");
// //     const [date] = useState(new Date().toISOString().split("T")[0]);

// //     const [attendance, setAttendance] = useState<Record<
// //       string,
// //       { morning: boolean; afternoon: boolean }
// //     >>({});

// //     const [allowed, setAllowed] = useState(false);
// //     const [distance, setDistance] = useState<number | null>(null);
// //     const [checking, setChecking] = useState(true);

// //     // ============================
// //     // GEO CHECK UTILS
// //     // ============================
// //     function getDistanceFromSchool(schoolLat, schoolLng, teacherLat, teacherLng) {
// //       const toRad = (value) => (value * Math.PI) / 180;

// //       const R = 6371000;
// //       const dLat = toRad(teacherLat - schoolLat);
// //       const dLng = toRad(teacherLng - schoolLng);

// //       const a =
// //         Math.sin(dLat / 2) * Math.sin(dLat / 2) +
// //         Math.cos(toRad(schoolLat)) *
// //           Math.cos(toRad(teacherLat)) *
// //           Math.sin(dLng / 2) *
// //           Math.sin(dLng / 2);

// //       const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

// //       const distance = R * c;

// //       return {
// //         distanceInMeters: Math.round(distance),
// //         isWithin500m: distance <= 500,
// //       };
// //     }


// //     async function verifyTeacherLocation() {
// //       try {
// //         setChecking(true);

// //         const school = await api.get(`/schools/${schoolId}/location`);
// //         const { lat: schoolLat, lng: schoolLng } = school.data;

// //         if (!navigator.geolocation) {
// //           toast({ title: "Location not supported" });
// //           setAllowed(false);
// //           return;
// //         }

// //         navigator.geolocation.getCurrentPosition(
// //           position => {
// //             const teacherLat = position.coords.latitude;
// //             const teacherLng = position.coords.longitude;

// //             const res = getDistanceFromSchool(
// //               schoolLat,
// //               schoolLng,
// //               teacherLat,
// //               teacherLng
// //             );

// //             setDistance(res.distanceInMeters);
// //             setAllowed(res.isWithin500m);
// //             setChecking(false);
// //           },
// //           () => {
// //             toast({ title: "Location permission denied" });
// //             setAllowed(false);
// //             setChecking(false);
// //           },
// //           { enableHighAccuracy: true }
// //         );

// //       } catch (err) {
// //         console.log(err);
// //         setAllowed(false);
// //         setChecking(false);
// //       }
// //     }

// //     useEffect(() => {
// //       if (schoolId) verifyTeacherLocation();
// //     }, [schoolId]);


// //     // ============================
// //     // LOAD CLASSES
// //     // ============================
// //     useEffect(() => {
// //       if (!teacherId) return;
// //       api.get(`/classes/Byteacher/${teacherId}`)
// //         .then(res => setClasses(res.data || []));
// //     }, [teacherId]);


// //     // ============================
// //     // LOAD STUDENTS
// //     // ============================
// //     useEffect(() => {
// //       if (!selectedClassId) return;
// //       api.get(`/students?classId=${selectedClassId}`)
// //         .then(res => setStudents(res.data || []));
// //     }, [selectedClassId]);


// //     // ============================
// //     // TOGGLE
// //     // ============================
// //     function toggle(id: string, session: "morning" | "afternoon") {
// //       setAttendance(prev => ({
// //         ...prev,
// //         [id]: { 
// //           ...prev[id],
// //           [session]: !prev[id]?.[session]
// //         }
// //       }));
// //     }


// //     // ============================
// //     // SUBMIT
// //     // ============================
// //     async function submit() {

// //       if (!allowed) {
// //         toast({
// //           title:"Not in school zone",
// //           description:"Move closer to school"
// //         });
// //         return;
// //       }

// //       await api.post("/attendance",{
// //         schoolId,
// //         classId:selectedClassId,
// //         date,
// //         records: students.map(s=>({
// //           studentId:s._id,
// //           morning: attendance[s._id]?.morning?"present":"absent",
// //           afternoon: attendance[s._id]?.afternoon?"present":"absent"
// //         }))
// //       });

// //       toast({ title:"Attendance Saved" });
// //     }


// //     return (
// //       <div className="space-y-6">

// //         {/* HEADER */}
// //         <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

// //           <div>
// //             <h1 className="text-2xl md:text-3xl font-bold font-heading">
// //               Mark Attendance
// //             </h1>

// //             <p className="text-sm md:text-base text-muted-foreground">
// //               Morning & Afternoon tracking
// //             </p>

// //             {checking ? (
// //               <p className="text-xs md:text-sm text-muted-foreground mt-2">
// //                 Checking your location…
// //               </p>
// //             ) : allowed ? (
// //               <p className="text-xs md:text-sm text-green-600 mt-2">
// //                 You are inside school zone ({Math.round(distance||0)}m)
// //               </p>
// //             ) : (
// //               <p className="text-xs md:text-sm text-red-600 mt-2">
// //                 Outside school zone ({Math.round(distance||0)}m)
// //               </p>
// //             )}
// //           </div>


// //           {/* CLASS DROPDOWN */}
// //           <Select value={selectedClassId} onValueChange={setSelectedClassId}>
// //             <SelectTrigger className="w-full md:w-60">
// //               <SelectValue placeholder="Select Class" />
// //             </SelectTrigger>
// //             <SelectContent>
// //               {classes.map(c=>(
// //                 <SelectItem key={c._id} value={c._id}>
// //                   {c.className} - {c.section}
// //                 </SelectItem>
// //               ))}
// //             </SelectContent>
// //           </Select>

// //         </div>


// //         {/* CARD */}
// //         <Card>
// //           <CardHeader>
// //             <CardTitle className="text-base md:text-lg">
// //               {date}
// //             </CardTitle>
// //           </CardHeader>

// //           <CardContent>

// //             {!allowed ? (
// //               <p className="text-center text-red-600 py-10 text-sm md:text-base">
// //                 You must be inside the school campus to mark attendance
// //               </p>
// //             ) : students.length === 0 ? (
// //               <p className="text-center py-10 text-muted-foreground text-sm md:text-base">
// //                 Select a class
// //               </p>
// //             ) : (
// //               <>

// //                 {students.map(s=>(
// //                   <div 
// //                     key={s._id}
// //                     className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border p-3 rounded mb-2 text-sm md:text-base"
// //                   >
                    
// //                     <span className="font-medium break-words">
// //                       {s.name}
// //                     </span>

// //                     <div className="flex gap-6">

// //                       <label className="flex items-center gap-2">
// //                         <Checkbox 
// //                           checked={attendance[s._id]?.morning || false}
// //                           onCheckedChange={()=>toggle(s._id,"morning")}
// //                         />
// //                         Morning
// //                       </label>

// //                       <label className="flex items-center gap-2">
// //                         <Checkbox 
// //                           checked={attendance[s._id]?.afternoon || false}
// //                           onCheckedChange={()=>toggle(s._id,"afternoon")}
// //                         />
// //                         Afternoon
// //                       </label>

// //                     </div>
// //                   </div>
// //                 ))}

// //                 <Button onClick={submit} className="w-full mt-4">
// //                   <CheckCircle className="mr-2 h-4 w-4"/>
// //                   Submit
// //                 </Button>

// //               </>
// //             )}
// //           </CardContent>
// //         </Card>
// //       </div>
// //     );
// //   }

// import { useEffect, useState } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { toast } from "@/hooks/use-toast";
// import { CheckCircle } from "lucide-react";
// import api from "@/api/api";

// /* ================= TYPES ================= */

// type AttendanceState = "none" | "present" | "absent";

// type AttendanceMap = Record<
//   string,
//   { morning: AttendanceState; afternoon: AttendanceState }
// >;

// /* ================= COMPONENT ================= */

// export default function TeacherMarkAttendance() {
//   const schoolId = localStorage.getItem("schoolid");
//   const teacherId = localStorage.getItem("teacherId");

//   const [classes, setClasses] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);
//   const [selectedClassId, setSelectedClassId] = useState("");
//   const [attendance, setAttendance] = useState<AttendanceMap>({});

//   const [allowed, setAllowed] = useState(false);
//   const [distance, setDistance] = useState<number | null>(null);
//   const [checking, setChecking] = useState(true);

//   const date = new Date().toISOString().split("T")[0];

//   /* ================= GEO CHECK ================= */

//   function getDistanceFromSchool(
//     schoolLat: number,
//     schoolLng: number,
//     teacherLat: number,
//     teacherLng: number
//   ) {
//     const toRad = (v: number) => (v * Math.PI) / 180;
//     const R = 6371000;

//     const dLat = toRad(teacherLat - schoolLat);
//     const dLng = toRad(teacherLng - schoolLng);

//     const a =
//       Math.sin(dLat / 2) ** 2 +
//       Math.cos(toRad(schoolLat)) *
//         Math.cos(toRad(teacherLat)) *
//         Math.sin(dLng / 2) ** 2;

//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     const dist = R * c;

//     return {
//       meters: Math.round(dist),
//       allowed: dist <= 500,
//     };
//   }

//   async function verifyTeacherLocation() {
//     try {
//       setChecking(true);
//       const res = await api.get(`/schools/${schoolId}/location`);
//       const { lat, lng } = res.data;

//       navigator.geolocation.getCurrentPosition(
//         pos => {
//           const r = getDistanceFromSchool(
//             lat,
//             lng,
//             pos.coords.latitude,
//             pos.coords.longitude
//           );
//           setDistance(r.meters);
//           setAllowed(r.allowed);
//           setChecking(false);
//         },
//         () => {
//           toast({ title: "Location permission denied" });
//           setAllowed(false);
//           setChecking(false);
//         },
//         { enableHighAccuracy: true }
//       );
//     } catch {
//       setAllowed(false);
//       setChecking(false);
//     }
//   }

//   useEffect(() => {
//     if (schoolId) verifyTeacherLocation();
//   }, [schoolId]);

//   /* ================= LOAD CLASSES ================= */

//   useEffect(() => {
//     if (!teacherId) return;
//     api.get(`/classes/Byteacher/${teacherId}`).then(res => {
//       setClasses(res.data || []);
//     });
//   }, [teacherId]);

//   /* ================= LOAD STUDENTS ================= */

//   useEffect(() => {
//     if (!selectedClassId) return;

//     setAttendance({});
//     api.get(`/students?classId=${selectedClassId}`).then(res => {
//       setStudents(res.data || []);
//     });
//   }, [selectedClassId]);

//   /* ================= LOAD EXISTING ATTENDANCE ================= */

//   useEffect(() => {
//     if (!selectedClassId) return;

//     api
//       .get(`/attendance?classId=${selectedClassId}&date=${date}`)
//       .then(res => {
//         const map: AttendanceMap = {};
//         (res.data || []).forEach((r: any) => {
//           map[r.studentId] = {
//             morning: r.morning,
//             afternoon: r.afternoon,
//           };
//         });
//         setAttendance(map);
//       });
//   }, [selectedClassId, date]);

//   /* ================= STATE CYCLE ================= */

//   function cycleState(
//     studentId: string,
//     session: "morning" | "afternoon"
//   ) {
//     const current = attendance[studentId]?.[session] || "none";

//     const next: AttendanceState =
//       current === "none"
//         ? "present"
//         : current === "present"
//         ? "absent"
//         : "none";

//     setAttendance(prev => ({
//       ...prev,
//       [studentId]: {
//         ...prev[studentId],
//         [session]: next,
//       },
//     }));
//   }

//   /* ================= SUBMIT ================= */

//   async function submit() {
//     if (!allowed) {
//       toast({ title: "You are outside school campus" });
//       return;
//     }

//     await api.post("/attendance", {
//       schoolId,
//       classId: selectedClassId,
//       date,
//       records: students.map(s => ({
//         studentId: s._id,
//         morning: attendance[s._id]?.morning || "none",
//         afternoon: attendance[s._id]?.afternoon || "none",
//       })),
//     });

//     toast({ title: "Attendance saved successfully" });
//   }

//   /* ================= UI HELPERS ================= */

//   function AttendanceButton({
//   value = "none",
//     onClick,
//   }: {
//     value: AttendanceState;
//     onClick: () => void;
//   }) {
//     const styles = {
//       none: "bg-gray-200 text-gray-700",
//       present: "bg-green-500 text-white",
//       absent: "bg-red-500 text-white",
//     };

//     return (
//       <button
//         onClick={onClick}
//         className={`px-3 py-1 rounded-full text-xs font-medium ${styles[value]}`}
//       >
//         {value.toUpperCase()}
//       </button>
//     );
//   }

//   /* ================= RENDER ================= */

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row md:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold">Mark Attendance</h1>
//           {checking ? (
//             <p className="text-sm text-muted-foreground">
//               Checking location...
//             </p>
//           ) : allowed ? (
//             <p className="text-sm text-green-600">
//               Inside school ({distance}m)
//             </p>
//           ) : (
//             <p className="text-sm text-red-600">
//               Outside school ({distance}m)
//             </p>
//           )}
//         </div>

//         <Select value={selectedClassId} onValueChange={setSelectedClassId}>
//           <SelectTrigger className="w-60">
//             <SelectValue placeholder="Select Class" />
//           </SelectTrigger>
//           <SelectContent>
//             {classes.map(c => (
//               <SelectItem key={c._id} value={c._id}>
//                 {c.className} - {c.section}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* CARD */}
//       <Card>
//         <CardHeader>
//           <CardTitle>{date}</CardTitle>
//         </CardHeader>

//         <CardContent>
//           {!allowed ? (
//             <p className="text-center text-red-600 py-10">
//               You must be inside the school campus
//             </p>
//           ) : students.length === 0 ? (
//             <p className="text-center py-10 text-muted-foreground">
//               Select a class
//             </p>
//           ) : (
//             <>
//               {students.map(s => {
//                 const data = attendance[s._id] || {
//                   morning: "none",
//                   afternoon: "none",
//                 };

//                 return (
//                   <div
//                     key={s._id}
//                     className="flex flex-col md:flex-row md:justify-between gap-3 border p-3 rounded mb-2"
//                   >
//                     <span className="font-medium">{s.name}</span>

//                     <div className="flex gap-3">
//                       <AttendanceButton
//                         value={data.morning}
//                         onClick={() => cycleState(s._id, "morning")}
//                       />
//                       <AttendanceButton
//                         value={data.afternoon}
//                         onClick={() => cycleState(s._id, "afternoon")}
//                       />
//                     </div>
//                   </div>
//                 );
//               })}

//               <Button onClick={submit} className="w-full mt-4">
//                 <CheckCircle className="mr-2 h-4 w-4" />
//                 Submit Attendance
//               </Button>
//             </>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { CheckCircle, Loader2 } from "lucide-react";
import api from "@/api/api";

/* ================= TYPES ================= */

type AttendanceState = "none" | "present" | "absent";

type AttendanceMap = Record<
  string,
  { morning: AttendanceState; afternoon: AttendanceState }
>;

/* ================= HELPERS ================= */

const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

/* ================= COMPONENT ================= */

export default function TeacherMarkAttendance() {
  const schoolId = localStorage.getItem("schoolid");
  const teacherId = localStorage.getItem("teacherId");

  const [classes, setClasses] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [attendance, setAttendance] = useState<AttendanceMap>({});

  const [allowed, setAllowed] = useState(false);
  const [distance, setDistance] = useState<number | null>(null);
  const [checking, setChecking] = useState(true);

  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const date = new Date().toISOString().split("T")[0];

  /* ================= GEO CHECK ================= */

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

  async function verifyTeacherLocation() {
    try {
      setChecking(true);
      const res = await api.get(`/schools/${schoolId}/location`);
      const { lat, lng } = res.data;

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const r = getDistanceFromSchool(
            lat,
            lng,
            pos.coords.latitude,
            pos.coords.longitude
          );
          setDistance(r.meters);
          setAllowed(r.allowed);
          setChecking(false);
        },
        () => {
          toast({ title: "Location permission denied" });
          setAllowed(false);
          setChecking(false);
        },
        { enableHighAccuracy: true }
      );
    } catch {
      setAllowed(false);
      setChecking(false);
    }
  }

  useEffect(() => {
    if (schoolId) verifyTeacherLocation();
  }, [schoolId]);

  /* ================= LOAD CLASSES ================= */

  useEffect(() => {
    if (!teacherId) return;

    const loadClasses = async () => {
      try {
        setLoadingClasses(true);
        const res = await api.get(`/classes/Byteacher/${teacherId}`);
        setClasses(res.data || []);
      } catch (err) {
        console.error(err);
        toast({ title: "Failed to load classes", variant: "destructive" });
      } finally {
        setLoadingClasses(false);
      }
    };

    loadClasses();
  }, [teacherId]);

  /* ================= LOAD STUDENTS ================= */

  useEffect(() => {
    if (!selectedClassId) return;

    setAttendance({});
    const loadStudents = async () => {
      try {
        setLoadingStudents(true);
        const res = await api.get(`/students?classId=${selectedClassId}`);
        setStudents(res.data || []);
      } catch (err) {
        console.error(err);
        toast({ title: "Failed to load students", variant: "destructive" });
        setStudents([]);
      } finally {
        setLoadingStudents(false);
      }
    };

    loadStudents();
  }, [selectedClassId]);

  /* ================= LOAD EXISTING ATTENDANCE ================= */

  useEffect(() => {
    if (!selectedClassId) return;

    api.get(`/attendance?classId=${selectedClassId}&date=${date}`).then((res) => {
      const map: AttendanceMap = {};
      (res.data || []).forEach((r: any) => {
        map[r.studentId] = {
          morning: r.morning,
          afternoon: r.afternoon,
        };
      });
      setAttendance(map);
    });
  }, [selectedClassId, date]);

  /* ================= STATE CYCLE ================= */

  function cycleState(studentId: string, session: "morning" | "afternoon") {
    const current = attendance[studentId]?.[session] || "none";

    const next: AttendanceState =
      current === "none"
        ? "present"
        : current === "present"
        ? "absent"
        : "none";

    setAttendance((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [session]: next,
      },
    }));
  }

  /* ================= SUBMIT ================= */

  async function submit() {
    if (!allowed) {
      toast({ title: "You are outside school campus" });
      return;
    }

    if (!selectedClassId) {
      toast({ title: "Please select a class" });
      return;
    }

    if (students.length === 0) {
      toast({ title: "No students found for this class" });
      return;
    }

    try {
      setSubmitting(true);

      await api.post("/attendance", {
        schoolId,
        classId: selectedClassId,
        date,
        records: students.map((s) => ({
          studentId: s._id,
          morning: attendance[s._id]?.morning || "none",
          afternoon: attendance[s._id]?.afternoon || "none",
        })),
      });

      toast({ title: "Attendance saved successfully" });
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to save attendance",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  /* ================= UI HELPERS ================= */

  function AttendanceButton({
    value = "none",
    onClick,
    disabled,
  }: {
    value: AttendanceState;
    onClick: () => void;
    disabled?: boolean;
  }) {
    const styles = {
      none: "bg-gray-200 text-gray-700 hover:bg-gray-300",
      present: "bg-green-500 text-white hover:bg-green-600",
      absent: "bg-red-500 text-white hover:bg-red-600",
    };

    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`px-3 py-1 rounded-full text-xs font-medium transition ${
          styles[value]
        } disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        {value.toUpperCase()}
      </button>
    );
  }

  /* ================= RENDER ================= */

  const canInteract = allowed && !checking && !!selectedClassId;
  const showStudents = allowed && selectedClassId && !loadingStudents;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div>
          <h1 className="text-2xl font-bold">Mark Attendance</h1>

          {checking ? (
            <p className="text-sm text-muted-foreground">Checking location...</p>
          ) : allowed ? (
            <p className="text-sm text-green-600">
              Inside school ({distance ?? 0}m)
            </p>
          ) : (
            <p className="text-sm text-red-600">
              Outside school ({distance ?? 0}m)
            </p>
          )}
        </div>

        <div className="w-full md:w-auto">
          <Select value={selectedClassId} onValueChange={setSelectedClassId}>
            <SelectTrigger className="w-full md:w-60">
              <SelectValue
                placeholder={loadingClasses ? "Loading classes..." : "Select Class"}
              />
            </SelectTrigger>

            <SelectContent>
              {classes.map((c) => (
                <SelectItem key={c._id} value={c._id}>
                  {truncateText(`${c.className} - ${c.section}`, 18)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* CARD */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base sm:text-lg">{date}</CardTitle>
        </CardHeader>

        <CardContent>
          {!allowed ? (
            <p className="text-center text-red-600 py-10">
              You must be inside the school campus
            </p>
          ) : !selectedClassId ? (
            <p className="text-center py-10 text-muted-foreground">
              Select a class to start marking attendance
            </p>
          ) : loadingStudents ? (
            <div className="flex items-center justify-center py-10 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              Loading students...
            </div>
          ) : students.length === 0 ? (
            <p className="text-center py-10 text-muted-foreground">
              No students found in this class
            </p>
          ) : (
            <>
              <div className="space-y-2">
                {students.map((s) => {
                  const data = attendance[s._id] || {
                    morning: "none",
                    afternoon: "none",
                  };

                  return (
                    <div
                      key={s._id}
                      className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border p-3 rounded-lg"
                    >
                      <span className="font-medium truncate" title={s.name}>
                        {truncateText(s.name, 18)}
                      </span>

                      <div className="flex gap-3">
                        <AttendanceButton
                          value={data.morning}
                          disabled={!canInteract || submitting}
                          onClick={() => cycleState(s._id, "morning")}
                        />
                        <AttendanceButton
                          value={data.afternoon}
                          disabled={!canInteract || submitting}
                          onClick={() => cycleState(s._id, "afternoon")}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button
                onClick={submit}
                disabled={!canInteract || submitting}
                className="w-full mt-4"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Submit Attendance
                  </>
                )}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
