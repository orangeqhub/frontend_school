// import { useEffect, useState } from "react";
// import axios from "axios";
// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Eye, Pencil, Plus } from "lucide-react";
// import { toast } from "@/hooks/use-toast";
// import api from "@/api/api";

// export default function StaffTeachers() {

//   const schoolId = localStorage.getItem("schoolid");  // ⭐ IMPORTANT
//   const [teachers, setTeachers] = useState([]);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [selectedTeacher, setSelectedTeacher] = useState(null);

// const subjectsList = [
//   "Mathematics","Physics","Chemistry","Biology",
//   "English","History","Geography","Computer Science",
//   "Science","Telugu","Urdu","Hindi","social studies","General knowledge","Language 2",
// ];

//   const [formData, setFormData] = useState({
//     name:"",
//     email:"",
//     phone:"",
//     qualification:"",
//     experience:"",
//     password:"",
//     subjects:[],
//     status:"active",
//     schoolId:schoolId
//   });

//   // LOAD TEACHERS
//   useEffect(() => {
//     api.get(`/teachers/BySchool/${schoolId}`)
//       .then(res => setTeachers(res.data))
//       .catch(() => toast({title:"Failed to load teachers",variant:"destructive"}));
//   }, []);

//   // LOAD CLASSES FOR SCHOOL


//   const toggleSubject = s =>
//     setFormData(p => ({
//       ...p,
//       subjects: p.subjects.includes(s)
//         ? p.subjects.filter(x=>x!==s)
//         : [...p.subjects,s]
//     }));

  

//   // SAVE TEACHER
//   const saveTeacher = async () => {

//     if(!selectedTeacher && !formData.password){
//       return toast({title:"Password required",variant:"destructive"});
//     }

//     if(selectedTeacher){
//       await api.put(`/teachers/${selectedTeacher._id}`,formData);
//       toast({title:"Teacher updated"});
//     } else {
//       await api.post("/teachers",{
//         ...formData
//       });
//       toast({title:"Teacher created"});
//     }

//     // reload teachers
//     const res = await api.get(`/teachers/BySchool/${schoolId}`);
//     setTeachers(res.data);

//     setIsDialogOpen(false);
//   };


//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex justify-between">
//         <h1 className="text-3xl font-heading">Teachers</h1>

//         <Button onClick={()=>{
//           setSelectedTeacher(null);
//           setFormData({
//             name:"",
//             email:"",
//             phone:"",
//             qualification:"",
//             experience:"",
//             password:"",
//             subjects:[],
//             status:"active",
//             schoolId:schoolId
//           });
//           setIsDialogOpen(true);
//         }}>
//           <Plus className="mr-2 h-4 w-4"/> Add Teacher
//         </Button>
//       </div>


//       {/* TABLE */}
//       <DataTable
//         data={teachers}
//         columns={[
//           {key:"teacherId",header:"ID"},
//           {key:"name",header:"Name"},
//           {key:"email",header:"Email"},
//           {key:"subjects",header:"Subjects"},
//           {key:"status",header:"Status",render:t=><StatusBadge status={t.status}/>}
//         ]}
//         actions={t=>(
//           <div className="flex gap-2">
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={()=>{
//                 setSelectedTeacher(t);
//                 setFormData(t);
//                 setIsDialogOpen(true);
//               }}
//             >
//               <Pencil className="h-4 w-4"/>
//             </Button>
//           </div>
//         )}
//       />


//       {/* DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="max-h-[90vh] overflow-y-auto">

//           <DialogHeader>
//             <DialogTitle>
//               {selectedTeacher ? "Edit Teacher" : "Add Teacher"}
//             </DialogTitle>
//           </DialogHeader>


//           <div className="space-y-4">

//             <Input
//               placeholder="Name"
//               value={formData.name}
//               onChange={e=>setFormData({...formData,name:e.target.value})}
//             />

//             <Input
//               placeholder="Email"
//               value={formData.email}
//               onChange={e=>setFormData({...formData,email:e.target.value})}
//             />

//             {!selectedTeacher && (
//               <Input
//                 type="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={e=>setFormData({...formData,password:e.target.value})}
//               />
//             )}

//             <Input
//               placeholder="Phone"
//               value={formData.phone}
//               onChange={e=>setFormData({...formData,phone:e.target.value})}
//             />

//             <Input
//               placeholder="Qualification"
//               value={formData.qualification}
//               onChange={e=>setFormData({...formData,qualification:e.target.value})}
//             />

//             <Input
//               placeholder="Experience"
//               value={formData.experience}
//               onChange={e=>setFormData({...formData,experience:e.target.value})}
//             />


//             {/* SUBJECTS */}
//             <Label>Subjects</Label>
//             <div className="flex flex-wrap gap-2">
//               {subjectsList.map(s=>(
//                 <Badge
//                   key={s}
//                   onClick={()=>toggleSubject(s)}
//                   className="cursor-pointer"
//                   variant={formData.subjects.includes(s) ? "default" : "outline"}
//                 >
//                   {s}
//                 </Badge>
//               ))}
//             </div>


        
//           </div>


//           <DialogFooter>
//             <Button onClick={saveTeacher}>
//               Save
//             </Button>
//           </DialogFooter>

//         </DialogContent>
//       </Dialog>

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
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Pencil, Plus, Loader2 } from "lucide-react";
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

export default function StaffTeachers() {
  const schoolId = localStorage.getItem("schoolid"); // ⭐ IMPORTANT

  const [teachers, setTeachers] = useState<any[]>([]);
  const [loadingTeachers, setLoadingTeachers] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);

  const [saving, setSaving] = useState(false);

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

  const [formData, setFormData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    password: "",
    subjects: [],
    status: "active",
    schoolId: schoolId,
  });

  // LOAD TEACHERS
  useEffect(() => {
    setLoadingTeachers(true);

    api
      .get(`/teachers/BySchool/${schoolId}`)
      .then((res) => setTeachers(Array.isArray(res.data) ? res.data : []))
      .catch(() =>
        toast({ title: "Failed to load teachers", variant: "destructive" })
      )
      .finally(() => setLoadingTeachers(false));
  }, []);

  const toggleSubject = (s: string) =>
    setFormData((p: any) => ({
      ...p,
      subjects: p.subjects.includes(s)
        ? p.subjects.filter((x: string) => x !== s)
        : [...p.subjects, s],
    }));

  // SAVE TEACHER
  const saveTeacher = async () => {
    if (saving) return;

    if (!selectedTeacher && !formData.password) {
      return toast({ title: "Password required", variant: "destructive" });
    }

    try {
      setSaving(true);

      if (selectedTeacher) {
        await api.put(`/teachers/${selectedTeacher._id}`, formData);
        toast({ title: "Teacher updated" });
      } else {
        await api.post("/teachers", {
          ...formData,
        });
        toast({ title: "Teacher created" });
      }

      // reload teachers
      const res = await api.get(`/teachers/BySchool/${schoolId}`);
      setTeachers(Array.isArray(res.data) ? res.data : []);

      setIsDialogOpen(false);
    } catch (err: any) {
      toast({
        title: err?.response?.data?.message || "Operation failed",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-heading font-bold truncate">Teachers</h1>
          <p className="text-muted-foreground truncate">
            Manage teacher records
          </p>
        </div>

        <Button
          disabled={saving}
          onClick={() => {
            setSelectedTeacher(null);
            setFormData({
              name: "",
              email: "",
              phone: "",
              qualification: "",
              experience: "",
              password: "",
              subjects: [],
              status: "active",
              schoolId: schoolId,
            });
            setIsDialogOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" /> Add Teacher
        </Button>
      </div>

      {/* TABLE */}
      {loadingTeachers ? (
        <p className="text-muted-foreground p-4">Loading...</p>
      ) : (
        <DataTable
          data={teachers}
          columns={[
            {
              key: "teacherId",
              header: "ID",
              render: (t: any) => (
                <span title={t.teacherId}>{truncate(t.teacherId, 10)}</span>
              ),
            },
            {
              key: "name",
              header: "Name",
              render: (t: any) => (
                <span title={t.name}>{truncate(t.name, 16)}</span>
              ),
            },
            {
              key: "email",
              header: "Email",
              render: (t: any) => (
                <span title={t.email}>{truncate(t.email, 18)}</span>
              ),
            },
            {
              key: "subjects",
              header: "Subjects",
              render: (t: any) => {
                const list = Array.isArray(t.subjects) ? t.subjects : [];
                const preview = list.slice(0, 2).map((s: string) => truncate(s, 10));

                return (
                  <div className="flex flex-wrap gap-1">
                    {preview.map((s: string, idx: number) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {s}
                      </Badge>
                    ))}
                    {list.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{list.length - 2}
                      </Badge>
                    )}
                  </div>
                );
              },
            },
            {
              key: "status",
              header: "Status",
              render: (t: any) => <StatusBadge status={t.status} />,
            },
          ]}
          actions={(t: any) => (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                disabled={saving}
                onClick={() => {
                  setSelectedTeacher(t);
                  setFormData(t);
                  setIsDialogOpen(true);
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            </div>
          )}
        />
      )}

      {/* DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>
              {selectedTeacher ? "Edit Teacher" : "Add Teacher"}
            </DialogTitle>
          </DialogHeader>

          <div
            className="space-y-4 py-2 overflow-y-auto pr-2"
            style={{ maxHeight: "65vh" }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {!selectedTeacher && (
              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Qualification</Label>
                <Input
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={(e) =>
                    setFormData({ ...formData, qualification: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Experience</Label>
              <Input
                placeholder="Experience"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
              />
            </div>

            {/* SUBJECTS */}
            <div className="space-y-2">
              <Label>Subjects</Label>

              <div className="flex flex-wrap gap-2">
                {subjectsList.map((s) => (
                  <Badge
                    key={s}
                    onClick={() => !saving && toggleSubject(s)}
                    className={`cursor-pointer ${
                      saving ? "opacity-60 pointer-events-none" : ""
                    }`}
                    variant={formData.subjects.includes(s) ? "default" : "outline"}
                    title={s}
                  >
                    {truncate(s, 14)}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>

            <Button onClick={saveTeacher} disabled={saving}>
              {saving ? (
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
    </div>
  );
}
