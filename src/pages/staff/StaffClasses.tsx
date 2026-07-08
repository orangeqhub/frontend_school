// import { useEffect, useState } from "react";
// import axios from "axios";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";

// import { Plus, Pencil, Users, BookOpen } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import api from "@/api/api";

// const subjectsList = [
//   "Mathematics",
//   "Physics",
//   "Chemistry",
//   "Biology",
//   "English",
//   "History",
//   "Geography",
//   "Computer Science",
//   "Science",
//   "Telugu",
//   "Urdu",
//   "Hindi",
//   "social studies",
//   "General knowledge",
//   "Language 2",
// ];

// export default function StaffClasses() {
//   const schoolId = localStorage.getItem("schoolid");

//   const [classes, setClasses] = useState([]);
//   const [teachers, setTeachers] = useState([]);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [selected, setSelected] = useState(null);
//   const [academicYear, setAcadamicyear] = useState(getAcademicYear());

//   const [formData, setFormData] = useState({
//     className: "",
//     section: "",
//     teacherId: "",
//     subjects: [],
//   });

//   // =========================
//   // LOAD DATA
//   // =========================
//   const loadClasses = async () => {
//     const res = await api.get(`/classes/BySchool/${schoolId}`);
//     setClasses(res.data);
//   };

//   const loadTeachers = async () => {
//     const res = await api.get(`/teachers/BySchool/${schoolId}`);
//     setTeachers(res.data);
//   };

//   useEffect(() => {
//     loadClasses();
//     loadTeachers();
//   }, []);

//   function getAcademicYear(startMonth = 6) {
//     // 6 = June (months are 1–12)
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth() + 1; // JS months are 0–11

//     const startYear = month >= startMonth ? year : year - 1;
//     const endYear = startYear + 1;

//     return `${startYear}-${endYear}`;
//   }

//   // =========================
//   // SUBJECTS SELECT
//   // =========================
//   const toggleSubject = (s) =>
//     setFormData((p) => ({
//       ...p,
//       subjects: p.subjects.includes(s)
//         ? p.subjects.filter((x) => x !== s)
//         : [...p.subjects, s],
//     }));

//   // =========================
//   // CREATE
//   // =========================
//   const openCreate = () => {
//     setSelected(null);
//     setFormData({
//       className: "",
//       section: "",
//       teacherId: "",
//       subjects: [],
//     });
//     setIsDialogOpen(true);
//   };

//   // =========================
//   // EDIT
//   // =========================
//   const openEdit = (cls) => {
//     setSelected(cls);
//     setFormData({
//       className: cls.className,
//       section: cls.section,
//       teacherId: cls.teacherId || "",
//       subjects: cls.subjects || [],
//     });
//     setIsDialogOpen(true);
//   };

//   // =========================
//   // SAVE
//   // =========================
//   const saveClass = async () => {
//     if (!formData.className || !formData.section) {
//       return toast({
//         title: "Class name & section required",
//         variant: "destructive",
//       });
//     }

//     if (selected) {
//       await api.put(`/classes/${selected._id}`, formData);
//       toast({ title: "Class updated" });
//     } else {
//       await api.post("/classes", {
//         ...formData,
//         schoolId,
//       });
//       toast({ title: "Class created" });
//     }

//     await loadClasses();
//     setIsDialogOpen(false);
//   };

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Classes</h1>
//           <p className="text-muted-foreground mt-1">Manage academic classes</p>
//         </div>

//         <Button onClick={openCreate}>
//           <Plus className="mr-2 h-4 w-4" />
//           Add Class
//         </Button>
//       </div>

//       {/* CLASS CARDS */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//         {classes.map((cls) => (
//           <Card key={cls._id} className="hover:shadow-sm">
//             <CardHeader className="pb-3">
//               <div className="flex justify-between items-center">
//                 <CardTitle className="text-lg">
//                   {cls.className} - {cls.section}
//                 </CardTitle>

//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => openEdit(cls)}
//                 >
//                   <Pencil className="h-4 w-4" />
//                 </Button>
//               </div>

//               <CardDescription>
//                 Teacher:{" "}
//                 {teachers.find((t) => t._id === cls.teacherId)?.name || "—"}
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div className="flex gap-4 text-sm">
//                 <div className="flex items-center gap-2">
//                   <Users className="h-4 w-4 text-muted-foreground" />
//                   {cls.studentCount || 0} Students
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <BookOpen className="h-4 w-4 text-muted-foreground" />
//                   {(cls.subjects || []).length} Subjects
//                 </div>
//               </div>

//               <div className="flex flex-wrap gap-1">
//                 {(cls.subjects || []).slice(0, 4).map((s) => (
//                   <Badge key={s} variant="secondary" className="text-xs">
//                     {s}
//                   </Badge>
//                 ))}

//                 {(cls.subjects || []).length > 4 && (
//                   <Badge variant="outline" className="text-xs">
//                     +{cls.subjects.length - 4}
//                   </Badge>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       {/* DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-lg">
//           <DialogHeader>
//             <DialogTitle>{selected ? "Edit Class" : "Add Class"}</DialogTitle>
//           </DialogHeader>

//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Class Name</Label>

//                 <Select
//                   value={formData.className}
//                   onValueChange={(v) =>
//                     setFormData({ ...formData, className: v })
//                   }
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Choose class" />
//                   </SelectTrigger>

//                   <SelectContent>
//                     {[
//                       "LKG",
//                       "UKG",
//                       "Class 1",
//                       "Class 2",
//                       "Class 3",
//                       "Class 4",
//                       "Class 5",
//                       "Class 6",
//                       "Class 7",
//                       "Class 8",
//                       "Class 9",
//                       "Class 10",
//                       "Class 11",
//                       "Class 12",
//                     ].map((x) => (
//                       <SelectItem key={x} value={`${x} ${academicYear}`}>
//                         {`${x} (${academicYear})`}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label>Section</Label>

//                 <Select
//                   value={
//                     ["A", "B", "C", "D", "Others"].includes(formData.section)
//                       ? formData.section
//                       : "Others"
//                   }
//                   onValueChange={(v) => {
//                     if (v === "Others") {
//                       setFormData({ ...formData, section: "" });
//                     } else {
//                       setFormData({ ...formData, section: v });
//                     }
//                   }}
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Section" />
//                   </SelectTrigger>

//                   <SelectContent>
//                     {["A", "B", "C", "D", "Others"].map((x) => (
//                       <SelectItem key={x} value={x}>
//                         {x}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 {!["A", "B", "C", "D"].includes(formData.section) && (
//                   <input
//                     type="text"
//                     className="border p-2 rounded w-full"
//                     placeholder="Enter section"
//                     value={formData.section}
//                     onChange={(e) =>
//                       setFormData({ ...formData, section: e.target.value })
//                     }
//                   />
//                 )}
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label>Class Teacher</Label>

//               <Select
//                 value={formData.teacherId}
//                 onValueChange={(v) =>
//                   setFormData({ ...formData, teacherId: v })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select teacher" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {teachers.map((t) => (
//                     <SelectItem key={t._id} value={t._id}>
//                       {t.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="space-y-2">
//               <Label>Subjects</Label>

//               <div className="flex flex-wrap gap-2">
//                 {subjectsList.map((s) => (
//                   <Badge
//                     key={s}
//                     onClick={() => toggleSubject(s)}
//                     className="cursor-pointer"
//                     variant={
//                       formData.subjects.includes(s) ? "default" : "outline"
//                     }
//                   >
//                     {s}
//                   </Badge>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={saveClass}>
//               {selected ? "Update" : "Create"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import { Plus, Pencil, Users, BookOpen, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import api from "@/api/api";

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

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function StaffClasses() {
  const schoolId = localStorage.getItem("schoolid");

  const [classes, setClasses] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [academicYear, setAcadamicyear] = useState(getAcademicYear());

  // UI-only locks
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    className: "",
    section: "",
    teacherId: "",
    subjects: [] as string[],
  });

  // =========================
  // LOAD DATA
  // =========================
  const loadClasses = async () => {
    const res = await api.get(`/classes/BySchool/${schoolId}`);
    setClasses(res.data);
  };

  const loadTeachers = async () => {
    const res = await api.get(`/teachers/BySchool/${schoolId}`);
    setTeachers(res.data);
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        await Promise.all([loadClasses(), loadTeachers()]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function getAcademicYear(startMonth = 6) {
    // 6 = June (months are 1–12)
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1; // JS months are 0–11

    const startYear = month >= startMonth ? year : year - 1;
    const endYear = startYear + 1;

    return `${startYear}-${endYear}`;
  }

  const teacherNameById = useMemo(() => {
    const map = new Map<string, string>();
    teachers.forEach((t: any) => map.set(t._id, t.name));
    return map;
  }, [teachers]);

  // =========================
  // SUBJECTS SELECT
  // =========================
  const toggleSubject = (s: string) =>
    setFormData((p) => ({
      ...p,
      subjects: p.subjects.includes(s)
        ? p.subjects.filter((x) => x !== s)
        : [...p.subjects, s],
    }));

  // =========================
  // CREATE
  // =========================
  const openCreate = () => {
    if (saving) return;

    setSelected(null);
    setFormData({
      className: "",
      section: "",
      teacherId: "",
      subjects: [],
    });
    setIsDialogOpen(true);
  };

  // =========================
  // EDIT
  // =========================
  const openEdit = (cls: any) => {
    if (saving) return;

    setSelected(cls);
    setFormData({
      className: cls.className,
      section: cls.section,
      teacherId: cls.teacherId || "",
      subjects: cls.subjects || [],
    });
    setIsDialogOpen(true);
  };

  // =========================
  // SAVE
  // =========================
  const saveClass = async () => {
    if (saving) return;

    if (!formData.className || !formData.section) {
      return toast({
        title: "Class name & section required",
        variant: "destructive",
      });
    }

    try {
      setSaving(true);

      if (selected) {
        await api.put(`/classes/${selected._id}`, formData);
        toast({ title: "Class updated" });
      } else {
        await api.post("/classes", {
          ...formData,
          schoolId,
        });
        toast({ title: "Class created" });
      }

      await loadClasses();
      setIsDialogOpen(false);
    } catch (e) {
      toast({ title: "Something went wrong", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">Classes</h1>
          <p className="text-muted-foreground mt-1 truncate">
            Manage academic classes
          </p>
        </div>

        <Button onClick={openCreate} disabled={loading || saving} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" />
          Add Class
        </Button>
      </div>

      {/* CLASS CARDS */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading classes...</span>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls: any) => {
            const title = `${cls.className || ""} - ${cls.section || ""}`;
            const teacherName = teacherNameById.get(cls.teacherId) || "—";

            return (
              <Card key={cls._id} className="hover:shadow-sm overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start gap-3">
                    <CardTitle className="text-lg min-w-0 truncate" title={title}>
                      {truncate(title, 10)}
                    </CardTitle>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(cls)}
                      disabled={saving}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>

                  <CardDescription className="truncate" title={teacherName}>
                    Teacher: {truncate(teacherName, 10)}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      {cls.studentCount || 0} Students
                    </div>

                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      {(cls.subjects || []).length} Subjects
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {(cls.subjects || []).slice(0, 4).map((s: string) => (
                      <Badge key={s} variant="secondary" className="text-xs" title={s}>
                        {truncate(s, 10)}
                      </Badge>
                    ))}

                    {(cls.subjects || []).length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{cls.subjects.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{selected ? "Edit Class" : "Add Class"}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Class Name</Label>

                <Select
                  value={formData.className}
                  onValueChange={(v) => setFormData({ ...formData, className: v })}
                  disabled={saving}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose class" />
                  </SelectTrigger>

                  <SelectContent>
                    {[
                      "LKG",
                      "UKG",
                      "Class 1",
                      "Class 2",
                      "Class 3",
                      "Class 4",
                      "Class 5",
                      "Class 6",
                      "Class 7",
                      "Class 8",
                      "Class 9",
                      "Class 10",
                      "Class 11",
                      "Class 12",
                    ].map((x) => (
                      <SelectItem key={x} value={`${x} ${academicYear}`}>
                        {`${x} (${academicYear})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Section</Label>

                <Select
                  value={
                    ["A", "B", "C", "D", "Others"].includes(formData.section)
                      ? formData.section
                      : "Others"
                  }
                  onValueChange={(v) => {
                    if (v === "Others") {
                      setFormData({ ...formData, section: "" });
                    } else {
                      setFormData({ ...formData, section: v });
                    }
                  }}
                  disabled={saving}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Section" />
                  </SelectTrigger>

                  <SelectContent>
                    {["A", "B", "C", "D", "Others"].map((x) => (
                      <SelectItem key={x} value={x}>
                        {x}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {!["A", "B", "C", "D"].includes(formData.section) && (
                  <input
                    type="text"
                    className="border p-2 rounded w-full"
                    placeholder="Enter section"
                    value={formData.section}
                    disabled={saving}
                    onChange={(e) =>
                      setFormData({ ...formData, section: e.target.value })
                    }
                  />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Class Teacher</Label>

              <Select
                value={formData.teacherId}
                onValueChange={(v) => setFormData({ ...formData, teacherId: v })}
                disabled={saving}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>

                <SelectContent>
                  {teachers.map((t: any) => (
                    <SelectItem key={t._id} value={t._id}>
                      {truncate(t.name, 25)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Subjects</Label>

              <div className="flex flex-wrap gap-2">
                {subjectsList.map((s) => (
                  <Badge
                    key={s}
                    onClick={() => !saving && toggleSubject(s)}
                    className={`cursor-pointer select-none ${
                      saving ? "opacity-60 pointer-events-none" : ""
                    }`}
                    variant={formData.subjects.includes(s) ? "default" : "outline"}
                    title={s}
                  >
                    {truncate(s, 10)}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={saving}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              onClick={saveClass}
              disabled={saving}
              className="w-full sm:w-auto"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : selected ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
