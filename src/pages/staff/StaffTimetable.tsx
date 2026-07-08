// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Plus, Pencil, Trash2 } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import { cn } from "@/lib/utils";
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


// export default function StaffTimetable() {

//   const schoolId = localStorage.getItem("schoolid");  // ⭐ IMPORTANT; // TODO: replace with real auth value

//   const [classes, setClasses] = useState<any[]>([]);
//   const [teachers, setTeachers] = useState<any[]>([]);
//   const [timetable, setTimetable] = useState<any[]>([]);
//   const [selectedClass, setSelectedClass] = useState<string>("");

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [selectedEntry, setSelectedEntry] = useState<any | null>(null);
//   const [formData, setFormData] = useState({
//     day: "",
//     time: "",
//     subject: "",
//     teacherId: ""
//   });

//   const subjectsList = [
//   "Mathematics","Physics","Chemistry","Biology",
//   "English","History","Geography","Computer Science",
//   "Science","Telugu","Urdu","Hindi","social studies","General knowledge","Language 2",
// ];

//   const [loading, setLoading] = useState(true);

//   // ---------- LOAD BASE DATA ----------
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const [clsRes, teacherRes] = await Promise.all([
//           api.get(`/classes/BySchool/${schoolId}`),
//           api.get(`/teachers/BySchool/${schoolId}`)
//         ]);

//         setClasses(clsRes.data);
//         setTeachers(teacherRes.data);

//         if (clsRes.data.length) setSelectedClass(clsRes.data[0]._id);
//       } catch (e: any) {
//         toast({ title: "Failed to load data", description: e.message, variant: "destructive" });
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   // ---------- LOAD TIMETABLE ----------
//   useEffect(() => {
//     if (!selectedClass) return;

//     const loadTT = async () => {
//       const res = await api.get(`/timetable?classId=${selectedClass}`);
//       setTimetable(res.data);
//     };
//     loadTT();
//   }, [selectedClass]);

//   // ---------- HELPERS ----------
//   const getEntry = (day: string, time: string) =>
//     timetable.find(t => t.day === day && t.time === time);

//   // ---------- CRUD ----------
//   const handleAdd = (day: string, time: string) => {
//     setSelectedEntry(null);
//     setFormData({ day, time, subject: "", teacherId: "" });
//     setIsDialogOpen(true);
//   };

//   const handleEdit = (entry: any) => {
//     setSelectedEntry(entry);
//     setFormData({
//       day: entry.day,
//       time: entry.time,
//       subject: entry.subject,
//       teacherId: entry.teacherId
//     });
//     setIsDialogOpen(true);
//   };

//   const handleDelete = async (entry: any) => {
//     await api.delete(`/timetable/${entry._id}`);
//     setTimetable(timetable.filter(t => t._id !== entry._id));
//     toast({ title: "Entry deleted", variant: "destructive" });
//   };

//   const handleSubmit = async () => {
//     if (!formData.teacherId || !formData.subject) {
//       toast({ title: "Fill all fields", variant: "destructive" });
//       return;
//     }

//     try {
//       if (selectedEntry) {
//         const res = await api.put(`/timetable/${selectedEntry._id}`, {
//           schoolId,
//           classId: selectedClass,
//           ...formData
//         });

//         setTimetable(timetable.map(t => t._id === selectedEntry._id ? res.data : t));
//         toast({ title: "Updated" });

//       } else {
//         const res = await api.post(`/timetable`, {
//           schoolId,
//           classId: selectedClass,
//           ...formData
//         });

//         setTimetable([...timetable, res.data]);
//         toast({ title: "Added" });
//       }

//       setIsDialogOpen(false);

//     } catch (e: any) {
//       toast({ title: "Save failed", description: e.message, variant: "destructive" });
//     }
//   };

//   if (loading) return <p>Loading…</p>;

//   // ---------- UI ----------
//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Timetable</h1>
//           <p className="text-muted-foreground mt-1">Manage class schedules</p>
//         </div>

//         <Select value={selectedClass} onValueChange={setSelectedClass}>
//           <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
//           <SelectContent>
//             {classes.map(c =>
//               <SelectItem key={c._id} value={c._id}>
//                 {c.className} - {c.section}
//               </SelectItem>
//             )}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* TABLE */}
//       <Card>
//   <CardHeader>
//     <CardTitle className="text-xl font-bold">
//       Weekly Schedule
//     </CardTitle>
//   </CardHeader>

//   <CardContent className="overflow-x-auto">
//     <div className="min-w-[900px] border rounded-lg shadow-sm">

//       {/* HEADER ROW */}
//       <div className="grid grid-cols-7 bg-muted border-b sticky top-0 z-10">
//         <div className="p-3 font-semibold text-sm border-r">
//           Time
//         </div>

//         {days.map(day => (
//           <div
//             key={day}
//             className="p-3 font-semibold text-center text-sm border-r"
//           >
//             {day}
//           </div>
//         ))}
//       </div>

//       {/* ROWS */}
//       {timeSlots.map(time => {

//         const isBreak =
//           time.includes("LUNCH") || time.includes("SNACK");

//         return (
//           <div
//             key={time}
//             className={`grid grid-cols-7 border-b ${
//               isBreak
//                 ? "bg-amber-50"
//                 : "hover:bg-muted/40 transition"
//             }`}
//           >
//             {/* TIME COLUMN */}
//             <div className="p-3 text-sm font-medium border-r flex items-center">
//               {time}
//             </div>

//             {/* DAY CELLS */}
//             {days.map(day => {
//               const entry = getEntry(day, time);
//               const teacher = teachers.find(
//                 t => t._id === entry?.teacherId
//               );

//               if (isBreak) {
//                 return (
//                   <div
//                     key={day + time}
//                     className="p-3 text-center text-sm font-semibold text-amber-700"
//                   >
//                     BREAK
//                   </div>
//                 );
//               }

//               return (
//                 <div
//                   key={day + time}
//                   className={cn(
//                     "p-3 min-h-[85px] border-r rounded-sm cursor-pointer",
//                     entry
//                       ? "bg-primary/10 border-primary/30"
//                       : "bg-background hover:bg-muted"
//                   )}
//                   onClick={() => !entry && handleAdd(day, time)}
//                 >
//                   {entry ? (
//                     <div className="flex flex-col justify-between h-full">
//                       <div>
//                         <p className="font-semibold text-sm">
//                           {entry.subject}
//                         </p>
//                         <p className="text-xs text-muted-foreground">
//                           {teacher?.name ?? "Unknown"}
//                         </p>
//                       </div>

//                       <div className="flex gap-2 justify-end mt-2">
//                         <Button
//                           size="icon"
//                           variant="ghost"
//                           className="h-6 w-6"
//                           onClick={e => {
//                             e.stopPropagation();
//                             handleEdit(entry);
//                           }}
//                         >
//                           <Pencil className="h-3 w-3" />
//                         </Button>

//                         <Button
//                           size="icon"
//                           variant="ghost"
//                           className="h-6 w-6"
//                           onClick={e => {
//                             e.stopPropagation();
//                             handleDelete(entry);
//                           }}
//                         >
//                           <Trash2 className="h-3 w-3 text-red-500" />
//                         </Button>
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="h-full flex items-center justify-center text-muted-foreground">
//                       <Plus className="h-4 w-4" />
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         );
//       })}
//     </div>
//   </CardContent>
// </Card>


//       {/* DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>{selectedEntry ? "Edit Entry" : "Add Entry"}</DialogTitle>
//           </DialogHeader>

//           <div className="grid gap-4 py-4">

//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Day</Label>
//                 <Input value={formData.day} disabled />
//               </div>
//               <div className="space-y-2">
//                 <Label>Time</Label>
//                 <Input value={formData.time} disabled />
//               </div>
//             </div>

//             <div className="space-y-2">
//   <Label>Subject</Label>
//   <Select
//     value={formData.subject}
//     onValueChange={v => setFormData({ ...formData, subject: v })}
//   >
//     <SelectTrigger>
//       <SelectValue placeholder="Select subject" />
//     </SelectTrigger>

//     <SelectContent>
//       {subjectsList.map(s => (
//         <SelectItem key={s} value={s}>
//           {s}
//         </SelectItem>
//       ))}
//     </SelectContent>
//   </Select>
// </div>


//             <div className="space-y-2">
//               <Label>Teacher</Label>
//               <Select
//                 value={formData.teacherId}
//                 onValueChange={v => setFormData({ ...formData, teacherId: v })}
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select teacher" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {teachers.map(t =>
//                     <SelectItem key={t._id} value={t._id}>
//                       {t.name}
//                     </SelectItem>
//                   )}
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
//             <Button onClick={handleSubmit}>
//               {selectedEntry ? "Update" : "Add"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import api from "@/api/api";
import { ConfirmDialog } from "@/components/ConfirmDialog";

/* ---------------------------
   Helpers
--------------------------- */
const truncate = (text: any, max = 10) => {
  if (!text) return "-";
  const str = String(text);
  return str.length > max ? str.substring(0, max) + "..." : str;
};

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

export default function StaffTimetable() {
  const schoolId = localStorage.getItem("schoolid");

  const [classes, setClasses] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [timetable, setTimetable] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<any | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteEntry, setDeleteEntry] = useState<any | null>(null);

  const [formData, setFormData] = useState({
    day: "",
    time: "",
    subject: "",
    teacherId: "",
  });

  const subjectsList = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "History",
    "Geography",
    "Computer Science",
    "Science",
    "Telugu",
    "Urdu",
    "Hindi",
    "social studies",
    "General knowledge",
    "Language 2",
  ];

  // ---------- LOAD BASE DATA ----------
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const [clsRes, teacherRes] = await Promise.all([
          api.get(`/classes/BySchool/${schoolId}`),
          api.get(`/teachers/BySchool/${schoolId}`),
        ]);

        setClasses(Array.isArray(clsRes.data) ? clsRes.data : []);
        setTeachers(Array.isArray(teacherRes.data) ? teacherRes.data : []);

        if (clsRes.data?.length) setSelectedClass(clsRes.data[0]._id);
      } catch (e: any) {
        toast({
          title: "Failed to load data",
          description: e.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ---------- LOAD TIMETABLE ----------
  useEffect(() => {
    if (!selectedClass) return;

    const loadTT = async () => {
      try {
        const res = await api.get(`/timetable?classId=${selectedClass}`);
        setTimetable(Array.isArray(res.data) ? res.data : []);
      } catch (e: any) {
        toast({
          title: "Failed to load timetable",
          description: e.message,
          variant: "destructive",
        });
      }
    };

    loadTT();
  }, [selectedClass]);

  // ---------- FAST LOOKUPS ----------
  const teacherMap = useMemo(() => {
    const m = new Map<string, any>();
    teachers.forEach((t) => m.set(t._id, t));
    return m;
  }, [teachers]);

  // ---------- HELPERS ----------
  const getEntry = (day: string, time: string) =>
    timetable.find((t) => t.day === day && t.time === time);

  // ---------- CRUD ----------
  const handleAdd = (day: string, time: string) => {
    setSelectedEntry(null);
    setFormData({ day, time, subject: "", teacherId: "" });
    setIsDialogOpen(true);
  };

  const handleEdit = (entry: any) => {
    setSelectedEntry(entry);
    setFormData({
      day: entry.day,
      time: entry.time,
      subject: entry.subject,
      teacherId: entry.teacherId,
    });
    setIsDialogOpen(true);
  };

  const askDelete = (entry: any) => {
    setDeleteEntry(entry);
    setIsDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteEntry) return;

    try {
      setSaving(true);

      await api.delete(`/timetable/${deleteEntry._id}`);

      setTimetable((prev) => prev.filter((t) => t._id !== deleteEntry._id));

      toast({ title: "Entry deleted", variant: "destructive" });
    } catch (e: any) {
      toast({
        title: "Delete failed",
        description: e.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (saving) return;

    if (!formData.teacherId || !formData.subject) {
      toast({ title: "Fill all fields", variant: "destructive" });
      return;
    }

    try {
      setSaving(true);

      if (selectedEntry) {
        const res = await api.put(`/timetable/${selectedEntry._id}`, {
          schoolId,
          classId: selectedClass,
          ...formData,
        });

        setTimetable((prev) =>
          prev.map((t) => (t._id === selectedEntry._id ? res.data : t))
        );

        toast({ title: "Updated" });
      } else {
        const res = await api.post(`/timetable`, {
          schoolId,
          classId: selectedClass,
          ...formData,
        });

        setTimetable((prev) => [...prev, res.data]);
        toast({ title: "Added" });
      }

      setIsDialogOpen(false);
    } catch (e: any) {
      toast({
        title: "Save failed",
        description: e.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading…</p>;

  // ---------- UI ----------
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Timetable</h1>
          <p className="text-muted-foreground mt-1">Manage class schedules</p>
        </div>

        <Select value={selectedClass} onValueChange={setSelectedClass}>
          <SelectTrigger className="w-52">
            <SelectValue placeholder="Select class" />
          </SelectTrigger>

          <SelectContent>
            {classes.map((c) => (
              <SelectItem key={c._id} value={c._id}>
                {truncate(c.className, 14)} - {truncate(c.section, 6)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* TABLE */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">Weekly Schedule</CardTitle>
        </CardHeader>

        <CardContent className="overflow-x-auto">
          <div className="min-w-[900px] border rounded-lg shadow-sm">
            {/* HEADER ROW */}
            <div className="grid grid-cols-7 bg-muted border-b sticky top-0 z-10">
              <div className="p-3 font-semibold text-sm border-r">Time</div>

              {days.map((day) => (
                <div
                  key={day}
                  className="p-3 font-semibold text-center text-sm border-r"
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
                    "grid grid-cols-7 border-b",
                    isBreak
                      ? "bg-amber-50"
                      : "hover:bg-muted/40 transition"
                  )}
                >
                  {/* TIME COLUMN */}
                  <div className="p-3 text-sm font-medium border-r flex items-center">
                    {truncate(time, 22)}
                  </div>

                  {/* DAY CELLS */}
                  {days.map((day) => {
                    const entry = getEntry(day, time);
                    const teacher = entry
                      ? teacherMap.get(entry.teacherId)
                      : null;

                    if (isBreak) {
                      return (
                        <div
                          key={day + time}
                          className="p-3 text-center text-sm font-semibold text-amber-700"
                        >
                          BREAK
                        </div>
                      );
                    }

                    return (
                      <div
                        key={day + time}
                        className={cn(
                          "p-3 min-h-[85px] border-r rounded-sm cursor-pointer",
                          entry
                            ? "bg-primary/10 border-primary/30"
                            : "bg-background hover:bg-muted"
                        )}
                        onClick={() => !entry && handleAdd(day, time)}
                      >
                        {entry ? (
                          <div className="flex flex-col justify-between h-full">
                            <div>
                              <p
                                className="font-semibold text-sm"
                                title={entry.subject}
                              >
                                {truncate(entry.subject, 14)}
                              </p>

                              <p
                                className="text-xs text-muted-foreground"
                                title={teacher?.name}
                              >
                                {truncate(teacher?.name ?? "Unknown", 14)}
                              </p>
                            </div>

                            <div className="flex gap-2 justify-end mt-2">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6"
                                disabled={saving}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(entry);
                                }}
                              >
                                <Pencil className="h-3 w-3" />
                              </Button>

                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6"
                                disabled={saving}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  askDelete(entry);
                                }}
                              >
                                <Trash2 className="h-3 w-3 text-red-500" />
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="h-full flex items-center justify-center text-muted-foreground">
                            <Plus className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ADD / EDIT DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>
              {selectedEntry ? "Edit Entry" : "Add Entry"}
            </DialogTitle>
          </DialogHeader>

          <div
            className="grid gap-4 py-4 overflow-y-auto pr-2"
            style={{ maxHeight: "65vh" }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Day</Label>
                <Input value={formData.day} disabled />
              </div>

              <div className="space-y-2">
                <Label>Time</Label>
                <Input value={formData.time} disabled />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Subject</Label>
              <Select
                value={formData.subject}
                onValueChange={(v) => setFormData({ ...formData, subject: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>

                <SelectContent>
                  {subjectsList.map((s) => (
                    <SelectItem key={s} value={s}>
                      {truncate(s, 20)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Teacher</Label>
              <Select
                value={formData.teacherId}
                onValueChange={(v) =>
                  setFormData({ ...formData, teacherId: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>

                <SelectContent>
                  {teachers.map((t) => (
                    <SelectItem key={t._id} value={t._id}>
                      {truncate(t.name, 22)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              disabled={saving}
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>

            <Button disabled={saving} onClick={handleSubmit}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : selectedEntry ? (
                "Update"
              ) : (
                "Add"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRM */}
      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete Timetable Entry"
        description={`Are you sure you want to delete "${deleteEntry?.subject}"?`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
