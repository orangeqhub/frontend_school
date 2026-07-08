// import { useEffect, useState } from "react";
// import axios from "axios";

// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { Button } from "@/components/ui/button";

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
//   SelectValue
// } from "@/components/ui/select";

// import { Textarea } from "@/components/ui/textarea";
// import { ConfirmDialog } from "@/components/ConfirmDialog";

// import { Plus, Pencil, Trash2 } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import api from "@/api/api";


// export default function StaffStudents() {

//   const [students, setStudents] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isDeleteOpen, setIsDeleteOpen] = useState(false);

//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     classId: "",
//     rollNumber: "",
//     parentName: "",
//     parentPhone: "",
//     address: "",
//     password: "",
//     status: "active",
//   });

//   const schoolId = localStorage.getItem("schoolid");


//   // ==========================
//   // LOAD DATA
//   // ==========================
//   useEffect(() => {
//     loadStudents();
//     loadClasses();
//   }, []);


//   async function loadStudents() {
//     try {
//       const res = await api.get(
//         `/students?schoolId=${schoolId}`
//       );

//       setStudents(Array.isArray(res.data) ? res.data : []);
//     } catch {
//       toast({ title: "Failed to load students", variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   }


//   async function loadClasses() {
//     try {
//       const res = await api.get(
//         `/classes/bySchool/${schoolId}`
//       );
//       setClasses(res.data);
//     } catch {
//       toast({ title: "Failed to load classes", variant: "destructive" });
//     }
//   }



//   // ==========================
//   // CREATE
//   // ==========================
//   const handleCreate = () => {
//     setSelectedStudent(null);
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       classId: "",
//       rollNumber: "",
//       parentName: "",
//       parentPhone: "",
//       address: "",
//       password: "",
//       status: "active",
//     });
//     setIsDialogOpen(true);
//   };



//   // ==========================
//   // EDIT
//   // ==========================
//   const handleEdit = (student) => {
//     setSelectedStudent(student);

//     setFormData({
//       name: student.name || "",
//       email: student.email || "",
//       phone: student.phone || "",
//       classId: student.classId || "",
//       rollNumber: student.rollNumber || "",
//       parentName: student.parentName || "",
//       parentPhone: student.parentPhone || "",
//       address: student.address || "",
//       password: "",
//       status: student.status || "active",
//     });

//     setIsDialogOpen(true);
//   };



//   // ==========================
//   // DELETE (DEACTIVATE)
//   // ==========================
//   const handleDelete = (student) => {
//     setSelectedStudent(student);
//     setIsDeleteOpen(true);
//   };



//   // ==========================
//   // SUBMIT
//   // ==========================
//   async function handleSubmit() {

//     if (!formData.name)
//       return toast({ title: "Name required", variant: "destructive" });

//     if (!formData.classId)
//       return toast({ title: "Class required", variant: "destructive" });

//     try {

//       // UPDATE
//       if (selectedStudent) {

//         await api.put(
//           `/students/${selectedStudent._id}`,
//           formData
//         );

//         toast({ title: "Student updated successfully" });
//       }

//       // CREATE
//       else {

//         await api.post(
//           "/students",
//           { ...formData, schoolId }
//         );

//         toast({ title: "Student created successfully" });
//       }

//       setIsDialogOpen(false);
//       loadStudents();

//     } catch (err) {
//       toast({
//         title: err?.response?.data?.message || "Operation failed",
//         variant: "destructive"
//       });
//     }
//   }



//   // ==========================
//   // CONFIRM DEACTIVATE
//   // ==========================
//   async function confirmDelete() {
//     try {
//       await api.put(
//         `/students/deactivate/${selectedStudent._id}`
//       );

//       toast({ title: "Student deactivated" });
//       loadStudents();

//     } catch {
//       toast({ title: "Failed to deactivate", variant: "destructive" });
//     }
//   }



//   if (loading) return <p>Loading...</p>;



//   return (
//     <div className="space-y-6">

//       <div className="flex justify-between">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Students</h1>
//           <p className="text-muted-foreground">Manage student records</p>
//         </div>

//         <Button onClick={handleCreate}>
//           <Plus className="mr-2 h-4 w-4" />
//           Add Student
//         </Button>
//       </div>



//       {/* TABLE */}
//       <DataTable
//         data={students}
//         searchKey="name"
//         columns={[
//           { key: "studentId", header: "ID" },
//           { key: "name", header: "Name" },
//           { key: "email", header: "Email" },
//           { key: "rollNumber", header: "Roll No" },
//           { key: "parentName", header: "Parent" },
//           { key: "parentPhone", header: "Parent Phone" },
//           {
//             key: "status",
//             header: "Status",
//             render: (row) => <StatusBadge status={row.status} />
//           },
//         ]}

//         actions={(student) => (
//           <div className="flex gap-2">
//             <Button variant="ghost" size="icon" onClick={() => handleEdit(student)}>
//               <Pencil className="h-4 w-4" />
//             </Button>
//             <Button variant="ghost" size="icon" onClick={() => handleDelete(student)}>
//               <Trash2 className="h-4 w-4 text-destructive" />
//             </Button>
//           </div>
//         )}
//       />



//       {/* ADD / EDIT DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>
//               {selectedStudent ? "Edit Student" : "Add Student"}
//             </DialogTitle>
//           </DialogHeader>


//           <div className="grid gap-4">

//             {/* NAME + EMAIL */}
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <Label>Name</Label>
//                 <Input
//                   value={formData.name}
//                   onChange={(e) =>
//                     setFormData({ ...formData, name: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <Label>Email</Label>
//                 <Input
//                   value={formData.email}
//                   onChange={(e) =>
//                     setFormData({ ...formData, email: e.target.value })
//                   }
//                 />
//               </div>
//             </div>


//             {/* PHONE + ROLL */}
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <Label>Phone</Label>
//                 <Input
//                   value={formData.phone}
//                   onChange={(e) =>
//                     setFormData({ ...formData, phone: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <Label>Roll Number</Label>
//                 <Input
//                   value={formData.rollNumber}
//                   onChange={(e) =>
//                     setFormData({ ...formData, rollNumber: e.target.value })
//                   }
//                 />
//               </div>
//             </div>


//             {/* CLASS */}
//             <div>
//               <Label>Class</Label>

//               <Select
//                 value={formData.classId}
//                 onValueChange={(v) =>
//                   setFormData({ ...formData, classId: v })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select class" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {classes.map(c => (
//                     <SelectItem key={c._id} value={c._id}>
//                       {c.className} - {c.section}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>


//             {/* PARENT DETAILS */}
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <Label>Parent Name</Label>
//                 <Input
//                   value={formData.parentName}
//                   onChange={(e) =>
//                     setFormData({ ...formData, parentName: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <Label>Parent Phone</Label>
//                 <Input
//                   value={formData.parentPhone}
//                   onChange={(e) =>
//                     setFormData({ ...formData, parentPhone: e.target.value })
//                   }
//                 />
//               </div>
//             </div>


//             {/* PASSWORD - ONLY WHEN CREATING */}
//             {!selectedStudent && (
//               <div>
//                 <Label>Login Password</Label>
//                 <Input
//                   value={formData.password}
//                   onChange={(e) =>
//                     setFormData({ ...formData, password: e.target.value })
//                   }
//                 />
//               </div>
//             )}


//             {/* ADDRESS */}
//             <div>
//               <Label>Address</Label>
//               <Textarea
//                 value={formData.address}
//                 onChange={(e) =>
//                   setFormData({ ...formData, address: e.target.value })
//                 }
//               />
//             </div>

//           </div>



//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>

//             <Button onClick={handleSubmit}>
//               Save
//             </Button>
//           </DialogFooter>

//         </DialogContent>
//       </Dialog>



//       {/* DELETE CONFIRM */}
//       <ConfirmDialog
//         open={isDeleteOpen}
//         onOpenChange={setIsDeleteOpen}
//         title="Deactivate Student"
//         description={`Are you sure you want to deactivate "${selectedStudent?.name}"?`}
//         confirmText="Deactivate"
//         variant="destructive"
//         onConfirm={confirmDelete}
//       />

//     </div>
//   );
// }


import { useEffect, useState } from "react";

import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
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

import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/ConfirmDialog";

import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import api from "@/api/api";

/* ---------------------------
   Helpers
--------------------------- */
const truncate = (text: any, max = 10) => {
  if (!text) return "-";
  const str = String(text);
  return str.length > max ? str.substring(0, max) + "..." : str;
};

export default function StaffStudents() {
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    classId: "",
    rollNumber: "",
    parentName: "",
    parentPhone: "",
    address: "",
    password: "",
    status: "active",
  });

  // extra safety states (no logic disturbance)
  const [submitting, setSubmitting] = useState(false);
  const [deactivating, setDeactivating] = useState(false);

  const schoolId = localStorage.getItem("schoolid");

  // ==========================
  // LOAD DATA
  // ==========================
  useEffect(() => {
    loadStudents();
    loadClasses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadStudents() {
    try {
      setLoading(true);

      const res = await api.get(`/students?schoolId=${schoolId}`);
      setStudents(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast({ title: "Failed to load students", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function loadClasses() {
    try {
      const res = await api.get(`/classes/bySchool/${schoolId}`);
      setClasses(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast({ title: "Failed to load classes", variant: "destructive" });
    }
  }

  // ==========================
  // CREATE
  // ==========================
  const handleCreate = () => {
    setSelectedStudent(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      classId: "",
      rollNumber: "",
      parentName: "",
      parentPhone: "",
      address: "",
      password: "",
      status: "active",
    });
    setIsDialogOpen(true);
  };

  // ==========================
  // EDIT
  // ==========================
  const handleEdit = (student: any) => {
    setSelectedStudent(student);

    setFormData({
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      classId: student.classId || "",
      rollNumber: student.rollNumber || "",
      parentName: student.parentName || "",
      parentPhone: student.parentPhone || "",
      address: student.address || "",
      password: "",
      status: student.status || "active",
    });

    setIsDialogOpen(true);
  };

  // ==========================
  // DELETE (DEACTIVATE)
  // ==========================
  const handleDelete = (student: any) => {
    setSelectedStudent(student);
    setIsDeleteOpen(true);
  };

  // ==========================
  // SUBMIT
  // ==========================
  async function handleSubmit() {
    if (submitting) return;

    if (!formData.name)
      return toast({ title: "Name required", variant: "destructive" });

    if (!formData.classId)
      return toast({ title: "Class required", variant: "destructive" });

    try {
      setSubmitting(true);

      // UPDATE
      if (selectedStudent) {
        await api.put(`/students/${selectedStudent._id}`, formData);
        toast({ title: "Student updated successfully" });
      }

      // CREATE
      else {
        await api.post("/students", { ...formData, schoolId });
        toast({ title: "Student created successfully" });
      }

      setIsDialogOpen(false);
      loadStudents();
    } catch (err: any) {
      toast({
        title: err?.response?.data?.message || "Operation failed",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  // ==========================
  // CONFIRM DEACTIVATE
  // ==========================
  async function confirmDelete() {
    if (deactivating) return;

    try {
      setDeactivating(true);

      await api.put(`/students/deactivate/${selectedStudent._id}`);

      toast({ title: "Student deactivated" });
      loadStudents();
    } catch {
      toast({ title: "Failed to deactivate", variant: "destructive" });
    } finally {
      setDeactivating(false);
    }
  }

  if (loading) return <p className="text-muted-foreground p-4">Loading...</p>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading truncate">Students</h1>
          <p className="text-muted-foreground truncate">
            Manage student records
          </p>
        </div>

        <Button onClick={handleCreate} disabled={submitting || deactivating}>
          <Plus className="mr-2 h-4 w-4" />
          Add Student
        </Button>
      </div>

      {/* TABLE */}
      <DataTable
        data={students}
        searchKey="name"
        columns={[
          {
            key: "studentId",
            header: "ID",
            render: (row: any) => (
              <span title={row.studentId}>{truncate(row.studentId, 10)}</span>
            ),
          },
          {
            key: "name",
            header: "Name",
            render: (row: any) => (
              <span title={row.name}>{truncate(row.name, 16)}</span>
            ),
          },
          {
            key: "email",
            header: "Email",
            render: (row: any) => (
              <span title={row.email}>{truncate(row.email, 18)}</span>
            ),
          },
          {
            key: "rollNumber",
            header: "Roll No",
            render: (row: any) => (
              <span title={row.rollNumber}>{truncate(row.rollNumber, 10)}</span>
            ),
          },
          {
            key: "parentName",
            header: "Parent",
            render: (row: any) => (
              <span title={row.parentName}>{truncate(row.parentName, 14)}</span>
            ),
          },
          {
            key: "parentPhone",
            header: "Parent Phone",
            render: (row: any) => (
              <span title={row.parentPhone}>
                {truncate(row.parentPhone, 12)}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            render: (row: any) => <StatusBadge status={row.status} />,
          },
        ]}
        actions={(student: any) => (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEdit(student)}
              disabled={submitting || deactivating}
            >
              <Pencil className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(student)}
              disabled={submitting || deactivating}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        )}
      />

      {/* ADD / EDIT DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>
              {selectedStudent ? "Edit Student" : "Add Student"}
            </DialogTitle>
          </DialogHeader>

          <div
            className="grid gap-4 py-4 overflow-y-auto pr-2"
            style={{ maxHeight: "65vh" }}
          >
            {/* NAME + EMAIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* PHONE + ROLL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Roll Number</Label>
                <Input
                  value={formData.rollNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, rollNumber: e.target.value })
                  }
                />
              </div>
            </div>

            {/* CLASS */}
            <div className="space-y-2">
              <Label>Class</Label>

              <Select
                value={formData.classId}
                onValueChange={(v) => setFormData({ ...formData, classId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>

                <SelectContent>
                  {classes.map((c: any) => (
                    <SelectItem key={c._id} value={c._id}>
                      {truncate(`${c.className} - ${c.section}`, 24)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* PARENT DETAILS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Parent Name</Label>
                <Input
                  value={formData.parentName}
                  onChange={(e) =>
                    setFormData({ ...formData, parentName: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Parent Phone</Label>
                <Input
                  value={formData.parentPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, parentPhone: e.target.value })
                  }
                />
              </div>
            </div>

            {/* PASSWORD - ONLY WHEN CREATING */}
            {!selectedStudent && (
              <div className="space-y-2">
                <Label>Login Password</Label>
                <Input
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            )}

            {/* ADDRESS */}
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={submitting}
            >
              Cancel
            </Button>

            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE CONFIRM */}
      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Deactivate Student"
        description={`Are you sure you want to deactivate "${selectedStudent?.name}"?`}
        confirmText={deactivating ? "Deactivating..." : "Deactivate"}
        variant="destructive"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
