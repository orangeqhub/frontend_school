// import { useEffect, useState } from "react";
// import api from "@/api/api";
// import { Button } from "@/components/ui/button";
// import { DataTable } from "@/components/DataTable";
// import {
//   Dialog,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Plus, Pencil } from "lucide-react";
// import { toast } from "@/hooks/use-toast";

// export default function AdminAcademicYears() {
//   const [schools, setSchools] = useState<any[]>([]);
//   const [academicYears, setAcademicYears] = useState<any[]>([]);
//   const [schoolId, setSchoolId] = useState("");

//   const [open, setOpen] = useState(false);
//   const [selected, setSelected] = useState<any>(null);

//   const [form, setForm] = useState({
//     name: "",
//     startDate: "",
//     endDate: "",
//     isActive: false,
//   });

//   /* ---------------- LOAD SCHOOLS ---------------- */
//   useEffect(() => {
//     api.get("/schools").then((res) => setSchools(res.data));
//   }, []);

//   /* ---------------- LOAD YEARS ---------------- */
//   const fetchYears = async (sid: string) => {
//     const res = await api.get(`/academic-years/school/${sid}`);
//     setAcademicYears(res.data);
//   };

//   /* ---------------- OPEN FORM ---------------- */
//   const openCreate = () => {
//     setSelected(null);
//     setForm({ name: "", startDate: "", endDate: "", isActive: false });
//     setOpen(true);
//   };

//   const openEdit = (year: any) => {
//     setSelected(year);
//     setForm({
//       name: year.name,
//       startDate: year.startDate.slice(0, 10),
//       endDate: year.endDate.slice(0, 10),
//       isActive: year.isActive,
//     });
//     setOpen(true);
//   };

//   /* ---------------- SUBMIT ---------------- */
//   const handleSubmit = async () => {
//     try {
//       if (!schoolId) {
//         toast({ title: "Select a school first", variant: "destructive" });
//         return;
//       }

//       if (selected) {
//         await api.put(`/academic-years/${selected._id}`, {
//           ...form,
//           schoolId,
//         });
//         toast({ title: "Academic Year updated" });
//       } else {
//         await api.post("/academic-years", {
//           ...form,
//           schoolId,
//         });
//         toast({ title: "Academic Year created" });
//       }

//       setOpen(false);
//       fetchYears(schoolId);
//     } catch {
//       toast({ title: "Operation failed", variant: "destructive" });
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold">Academic Years</h1>

//       {/* SCHOOL SELECT */}
//       <Select
//         value={schoolId}
//         onValueChange={(v) => {
//           setSchoolId(v);
//           fetchYears(v);
//         }}
//       >
//         <SelectTrigger className="w-[300px]">
//           <SelectValue placeholder="Select School" />
//         </SelectTrigger>
//         <SelectContent>
//           {schools.map((s) => (
//             <SelectItem key={s._id} value={s._id}>
//               {s.name}
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>

//       <Button onClick={openCreate} disabled={!schoolId}>
//         <Plus className="mr-2 h-4 w-4" /> Add Academic Year
//       </Button>

//       {/* TABLE */}
//       <DataTable
//         data={academicYears}
//         columns={[
//           { key: "name", header: "Year" },
//           { key: "startDate", header: "Start" },
//           { key: "endDate", header: "End" },
//           {
//             key: "isActive",
//             header: "Active",
//             render: (y) => (y.isActive ? "Yes" : "No"),
//           },
//         ]}
//         actions={(row) => (
//           <Button variant="ghost" onClick={() => openEdit(row)}>
//             <Pencil size={16} />
//           </Button>
//         )}
//       />

//       {/* DIALOG */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>
//               {selected ? "Edit Academic Year" : "Add Academic Year"}
//             </DialogTitle>
//           </DialogHeader>

//           <div className="space-y-4">
//             <div>
//               <Label>Name</Label>
//               <Input
//                 value={form.name}
//                 onChange={(e) => setForm({ ...form, name: e.target.value })}
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <Label>Start Date</Label>
//                 <Input
//                   type="date"
//                   value={form.startDate}
//                   onChange={(e) =>
//                     setForm({ ...form, startDate: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <Label>End Date</Label>
//                 <Input
//                   type="date"
//                   value={form.endDate}
//                   onChange={(e) =>
//                     setForm({ ...form, endDate: e.target.value })
//                   }
//                 />
//               </div>
//             </div>

//             <Select
//               value={form.isActive ? "true" : "false"}
//               onValueChange={(v) =>
//                 setForm({ ...form, isActive: v === "true" })
//               }
//             >
//               <SelectTrigger>
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="true">Active</SelectItem>
//                 <SelectItem value="false">Inactive</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <DialogFooter>
//             <Button onClick={handleSubmit}>
//               {selected ? "Update" : "Create"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import api from "@/api/api";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/DataTable";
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
import { Plus, Pencil } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function AcademicYearSettings() {
  /* ---------------- ROUTE CHECK ---------------- */
  const location = useLocation();
  const isStaff = location.pathname.startsWith("/staff");

  /* ---------------- STATES ---------------- */
  const [schools, setSchools] = useState<any[]>([]);
  const [academicYears, setAcademicYears] = useState<any[]>([]);
  const [schoolId, setSchoolId] = useState("");

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const [form, setForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
    isActive: false,
  });

  /* ---------------- LOAD SCHOOLS (ADMIN ONLY) ---------------- */
  useEffect(() => {
    if (!isStaff) {
      api.get("/schools").then((res) => setSchools(res.data));
    }
  }, [isStaff]);

  /* ---------------- STAFF: LOAD SCHOOL FROM LOCALSTORAGE ---------------- */
  useEffect(() => {
    if (isStaff) {
      const sid = localStorage.getItem("schoolid");
      if (sid) {
        setSchoolId(sid);
        fetchYears(sid);
      } else {
        toast({
          title: "School not found",
          description: "Please login again",
          variant: "destructive",
        });
      }
    }
  }, [isStaff]);

  /* ---------------- LOAD YEARS ---------------- */
  const fetchYears = async (sid: string) => {
    const res = await api.get(`/academic-years/school/${sid}`);
    setAcademicYears(res.data);
  };

  /* ---------------- OPEN FORM ---------------- */
  const openCreate = () => {
    setSelected(null);
    setForm({
      name: "",
      startDate: "",
      endDate: "",
      isActive: false,
    });
    setOpen(true);
  };

  const openEdit = (year: any) => {
    setSelected(year);
    setForm({
      name: year.name,
      startDate: year.startDate.slice(0, 10),
      endDate: year.endDate.slice(0, 10),
      isActive: year.isActive,
    });
    setOpen(true);
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async () => {
    try {
      if (!schoolId) {
        toast({ title: "Select a school first", variant: "destructive" });
        return;
      }

      if (selected) {
        await api.put(`/academic-years/${selected._id}`, {
          ...form,
          schoolId,
        });
        toast({ title: "Academic Year updated" });
      } else {
        await api.post("/academic-years", {
          ...form,
          schoolId,
        });
        toast({ title: "Academic Year created" });
      }

      setOpen(false);
      fetchYears(schoolId);
    } catch {
      toast({ title: "Operation failed", variant: "destructive" });
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Academic Years</h1>

      {/* SCHOOL SELECT (ADMIN ONLY) */}
      {!isStaff && (
        <Select
          value={schoolId}
          onValueChange={(v) => {
            setSchoolId(v);
            fetchYears(v);
          }}
        >
          <SelectTrigger className="w-[300px]">
            <SelectValue placeholder="Select School" />
          </SelectTrigger>
          <SelectContent>
            {schools.map((s) => (
              <SelectItem key={s._id} value={s._id}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      <Button onClick={openCreate} disabled={!schoolId}>
        <Plus className="mr-2 h-4 w-4" /> Add Academic Year
      </Button>

      {/* TABLE */}
      <DataTable
        data={academicYears}
        columns={[
          { key: "name", header: "Year" },
          { key: "startDate", header: "Start" },
          { key: "endDate", header: "End" },
          {
            key: "isActive",
            header: "Active",
            render: (y) => (y.isActive ? "Yes" : "No"),
          },
        ]}
        actions={(row) => (
          <Button variant="ghost" onClick={() => openEdit(row)}>
            <Pencil size={16} />
          </Button>
        )}
      />

      {/* DIALOG */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selected ? "Edit Academic Year" : "Add Academic Year"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Name</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                />
              </div>
            </div>

            <Select
              value={form.isActive ? "true" : "false"}
              onValueChange={(v) =>
                setForm({ ...form, isActive: v === "true" })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">Active</SelectItem>
                <SelectItem value="false">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button onClick={handleSubmit}>
              {selected ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
