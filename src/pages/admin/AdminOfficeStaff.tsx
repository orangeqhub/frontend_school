// // import { useEffect, useState } from "react";
// // import api from "@/api/api";
// // import { DataTable } from "@/components/DataTable";
// // import { StatusBadge } from "@/components/StatusBadge";
// // import { Button } from "@/components/ui/button";

// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogFooter,
// //   DialogHeader,
// //   DialogTitle,
// // } from "@/components/ui/dialog";

// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";

// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";

// // import { ConfirmDialog } from "@/components/ConfirmDialog";

// // import { Plus, Pencil, UserX, Eye } from "lucide-react";
// // import { toast } from "@/hooks/use-toast";

// // export default function AdminOfficeStaff() {
// //   const [staff, setStaff] = useState([]);
// //   const [schools, setSchools] = useState([]);   // 👈 all schools
// //   const [loading, setLoading] = useState(true);

// //   const [isDialogOpen, setIsDialogOpen] = useState(false);
// //   const [isViewOpen, setIsViewOpen] = useState(false);
// //   const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);

// //   const [selectedStaff, setSelectedStaff] = useState(null);

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     assignedSchool: "",    // stores school name or ID
// //     status: "active",
// //     password: ""
// //   });

// //   // =============================
// //   // FETCH STAFF
// //   // =============================
// //   const fetchStaff = async () => {
// //     try {
// //       setLoading(true);
// //       const res = await api.get("/staff");
// //       setStaff(res.data);
// //     } catch {
// //       toast({ title: "Failed to load staff", variant: "destructive" });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // =============================
// //   // FETCH SCHOOLS
// //   // =============================
// //   const fetchSchools = async () => {
// //     try {
// //       const res = await api.get("/schools");
// //       setSchools(res.data);
// //     } catch {
// //       toast({ title: "Failed to load schools", variant: "destructive" });
// //     }
// //   };

// //   useEffect(() => {
// //     fetchStaff();
// //     fetchSchools();   // 👈 load here
// //   }, []);

// //   // =============================
// //   // CREATE
// //   // =============================
// //   const handleCreate = () => {
// //     setSelectedStaff(null);
// //     setFormData({
// //       name: "",
// //       email: "",
// //       phone: "",
// //       assignedSchool: "",
// //       status: "active",
// //       password: ""
// //     });
// //     setIsDialogOpen(true);
// //   };

// //   // =============================
// //   // EDIT
// //   // =============================
// //   const handleEdit = (member) => {
// //     setSelectedStaff(member);
// //     setFormData({
// //       name: member.name,
// //       email: member.email,
// //       phone: member.phone,
// //       assignedSchool: member.assignedSchool,
// //       status: member.status,
// //       password: ""
// //     });
// //     setIsDialogOpen(true);
// //   };

// //   // =============================
// //   // SUBMIT (CREATE / UPDATE)
// //   // =============================
// //   const handleSubmit = async () => {
// //     try {
// //       if (!selectedStaff && !formData.password) {
// //         return toast({
// //           title: "Password required",
// //           variant: "destructive",
// //         });
// //       }

// //       if (!formData.assignedSchool) {
// //         return toast({
// //           title: "Please select a school",
// //           variant: "destructive",
// //         });
// //       }

// //       if (selectedStaff) {
// //         const res = await api.put(`/staff/${selectedStaff._id}`, formData);

// //         setStaff((prev) =>
// //           prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
// //         );

// //         toast({ title: "Staff updated successfully" });
// //       } else {
// //         const res = await api.post("/staff", formData);

// //         setStaff((prev) => [...prev, res.data]);

// //         toast({ title: "Staff created successfully" });
// //       }

// //       setIsDialogOpen(false);
// //     } catch (err) {
// //       toast({
// //         title: err?.response?.data?.message || "Operation failed",
// //         variant: "destructive",
// //       });
// //     }
// //   };

// //   // =============================
// //   // VIEW
// //   // =============================
// //   const handleView = (member) => {
// //     setSelectedStaff(member);
// //     setIsViewOpen(true);
// //   };

// //   // =============================
// //   // DEACTIVATE
// //   // =============================
// //   const handleDeactivate = (member) => {
// //     setSelectedStaff(member);
// //     setIsDeactivateOpen(true);
// //   };

// //   const confirmDeactivate = async () => {
// //     try {
// //       const res = await api.patch(`/staff/${selectedStaff._id}/deactivate`);

// //       setStaff((prev) =>
// //         prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
// //       );

// //       toast({ title: "Staff deactivated" });
// //     } catch {
// //       toast({ title: "Failed to deactivate", variant: "destructive" });
// //     }
// //   };

// //   return (
// //     <div className="space-y-6">

// //       {/* HEADER */}
// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //         <div>
// //           <h1 className="text-3xl font-bold font-heading">Office Staff</h1>
// //           <p className="text-muted-foreground mt-1">
// //             Manage office staff members
// //           </p>
// //         </div>

// //         <Button onClick={handleCreate}>
// //           <Plus className="mr-2 h-4 w-4" />
// //           Add Staff
// //         </Button>
// //       </div>

// //       {/* TABLE */}
// //       {loading ? (
// //         <p>Loading...</p>
// //       ) : (
// //         <DataTable
// //           data={staff}
// //           columns={[
// //             { key: "staffId", header: "Staff ID" },
// //             { key: "name", header: "Name" },
// //             { key: "email", header: "Email" },
// //             { key: "phone", header: "Phone" },
// //             { key: "schoolName", header: "Assigned School" },
// //             {
// //               key: "status",
// //               header: "Status",
// //               render: (m) => <StatusBadge status={m.status} />,
// //             },
// //           ]}
// //           searchKey="name"
// //           searchPlaceholder="Search staff..."
// //           actions={(member) => (
// //             <div className="flex gap-2">
// //               <Button variant="ghost" size="icon" onClick={() => handleView(member)}>
// //                 <Eye className="h-4 w-4" />
// //               </Button>

// //               <Button variant="ghost" size="icon" onClick={() => handleEdit(member)}>
// //                 <Pencil className="h-4 w-4" />
// //               </Button>

// //               <Button
// //                 variant="ghost"
// //                 size="icon"
// //                 disabled={member.status === "inactive"}
// //                 onClick={() => handleDeactivate(member)}
// //               >
// //                 <UserX className="h-4 w-4 text-destructive" />
// //               </Button>
// //             </div>
// //           )}
// //         />
// //       )}

// //       {/* ========================= */}
// //       {/* CREATE / EDIT DIALOG */}
// //       {/* ========================= */}
// //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// //         <DialogContent className="sm:max-w-lg">
// //           <DialogHeader>
// //             <DialogTitle>
// //               {selectedStaff ? "Edit Staff Member" : "Add New Staff Member"}
// //             </DialogTitle>
// //             <DialogDescription>
// //               {selectedStaff
// //                 ? "Update staff information"
// //                 : "Enter details for the new staff member"}
// //             </DialogDescription>
// //           </DialogHeader>

// //           <div className="grid gap-4 py-4">

// //             <div className="space-y-2">
// //               <Label>Full Name</Label>
// //               <Input
// //                 value={formData.name}
// //                 onChange={(e) =>
// //                   setFormData({ ...formData, name: e.target.value })
// //                 }
// //               />
// //             </div>

// //             <div className="grid grid-cols-2 gap-4">
// //               <div className="space-y-2">
// //                 <Label>Email</Label>
// //                 <Input
// //                   value={formData.email}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, email: e.target.value })
// //                   }
// //                 />
// //               </div>

// //               <div className="space-y-2">
// //                 <Label>Phone</Label>
// //                 <Input
// //                   value={formData.phone}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, phone: e.target.value })
// //                   }
// //                 />
// //               </div>
// //             </div>

// //             {/* SELECT SCHOOL */}
// //             <div className="space-y-2">
// //               <Label>Assigned School</Label>

// //               <Select
// //                 value={formData.assignedSchool}
// //                 onValueChange={(v) =>
// //                   setFormData({ ...formData, assignedSchool: v })
// //                 }
// //               >
// //                 <SelectTrigger>
// //                   <SelectValue placeholder="Select a school" />
// //                 </SelectTrigger>

// //                 <SelectContent>
// //                   {schools.map((school) => (
// //                     <SelectItem
// //                       key={school._id}
// //                       value={school._id}>
// //                       {school.name}
// //                     </SelectItem>
// //                   ))}
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             {/* STATUS */}
// //             <div className="space-y-2">
// //               <Label>Status</Label>

// //               <Select
// //                 value={formData.status}
// //                 onValueChange={(v) =>
// //                   setFormData({ ...formData, status: v })
// //                 }
// //               >
// //                 <SelectTrigger>
// //                   <SelectValue />
// //                 </SelectTrigger>

// //                 <SelectContent>
// //                   <SelectItem value="active">Active</SelectItem>
// //                   <SelectItem value="inactive">Inactive</SelectItem>
// //                 </SelectContent>
// //               </Select>
// //             </div>

// //             {/* PASSWORD — CREATE ONLY */}
// //             {!selectedStaff && (
// //               <div className="space-y-2">
// //                 <Label>Password</Label>
// //                 <Input
// //                   type="password"
// //                   value={formData.password}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, password: e.target.value })
// //                   }
// //                   placeholder="Set login password"
// //                 />
// //               </div>
// //             )}
// //           </div>

// //           <DialogFooter>
// //             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
// //               Cancel
// //             </Button>

// //             <Button onClick={handleSubmit}>
// //               {selectedStaff ? "Update" : "Create"}
// //             </Button>
// //           </DialogFooter>
// //         </DialogContent>
// //       </Dialog>

// //       {/* ========================= */}
// //       {/* VIEW DIALOG */}
// //       {/* ========================= */}
// //       <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
// //         <DialogContent className="sm:max-w-lg">
// //           <DialogHeader>
// //             <DialogTitle>Staff Details</DialogTitle>
// //           </DialogHeader>

// //           {selectedStaff && (
// //             <div className="space-y-4">

// //               <div className="grid grid-cols-2 gap-4">
// //                 <div>
// //                   <p className="text-sm text-muted-foreground">Staff ID</p>
// //                   <p className="font-medium">{selectedStaff.staffId}</p>
// //                 </div>

// //                 <div>
// //                   <p className="text-sm text-muted-foreground">Status</p>
// //                   <StatusBadge status={selectedStaff.status} />
// //                 </div>
// //               </div>

// //               <div>
// //                 <p className="text-sm text-muted-foreground">Name</p>
// //                 <p className="font-medium">{selectedStaff.name}</p>
// //               </div>

// //               <div className="grid grid-cols-2 gap-4">

// //                 <div>
// //                   <p className="text-sm text-muted-foreground">Email</p>
// //                   <p className="font-medium">{selectedStaff.email}</p>
// //                 </div>

// //                 <div>
// //                   <p className="text-sm text-muted-foreground">Phone</p>
// //                   <p className="font-medium">{selectedStaff.phone}</p>
// //                 </div>
// //               </div>

// //               <div>
// //                 <p className="text-sm text-muted-foreground">Assigned School</p>
// //                 <p className="font-medium">{selectedStaff.assignedSchool}</p>
// //               </div>

// //               <div>
// //                 <p className="text-sm text-muted-foreground">Joined</p>
// //                 <p className="font-medium">{selectedStaff.joinedAt}</p>
// //               </div>
// //             </div>
// //           )}
// //         </DialogContent>
// //       </Dialog>

// //       {/* ========================= */}
// //       {/* DEACTIVATE CONFIRM */}
// //       {/* ========================= */}
// //       <ConfirmDialog
// //         open={isDeactivateOpen}
// //         onOpenChange={setIsDeactivateOpen}
// //         title="Deactivate Staff Member"
// //         description={`Are you sure you want to deactivate "${selectedStaff?.name}"?`}
// //         confirmText="Deactivate"
// //         variant="destructive"
// //         onConfirm={confirmDeactivate}
// //       />
// //     </div>
// //   );
// // }



// import { useEffect, useState } from "react";
// import api from "@/api/api";
// import { DataTable } from "@/components/DataTable";
// import { StatusBadge } from "@/components/StatusBadge";
// import { Button } from "@/components/ui/button";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";

// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";

// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { ConfirmDialog } from "@/components/ConfirmDialog";

// import { Plus, Pencil, UserX, Eye } from "lucide-react";
// import { toast } from "@/hooks/use-toast";

// // Reusable component for text with ellipsis and tooltip
// const TruncatedText = ({ text, maxLength = 30 }) => {
//   if (!text) return <span className="text-muted-foreground">-</span>;
  
//   const needsTruncation = text.length > maxLength;
  
//   if (!needsTruncation) {
//     return <span>{text}</span>;
//   }
  
//   return (
//     <TooltipProvider>
//       <Tooltip delayDuration={200}>
//         <TooltipTrigger asChild>
//           <span className="truncate block cursor-help">
//             {text}
//           </span>
//         </TooltipTrigger>
//         <TooltipContent side="top" className="max-w-xs break-words">
//           <p>{text}</p>
//         </TooltipContent>
//       </Tooltip>
//     </TooltipProvider>
//   );
// };

// export default function AdminOfficeStaff() {
//   const [staff, setStaff] = useState([]);
//   const [schools, setSchools] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isViewOpen, setIsViewOpen] = useState(false);
//   const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);

//   const [selectedStaff, setSelectedStaff] = useState(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     assignedSchool: "",
//     status: "active",
//     password: ""
//   });

//   // =============================
//   // FETCH STAFF
//   // =============================
//   const fetchStaff = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/staff");
//       setStaff(res.data);
//     } catch {
//       toast({ title: "Failed to load staff", variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =============================
//   // FETCH SCHOOLS
//   // =============================
//   const fetchSchools = async () => {
//     try {
//       const res = await api.get("/schools");
//       setSchools(res.data);
//     } catch {
//       toast({ title: "Failed to load schools", variant: "destructive" });
//     }
//   };

//   useEffect(() => {
//     fetchStaff();
//     fetchSchools();
//   }, []);

//   // =============================
//   // CREATE
//   // =============================
//   const handleCreate = () => {
//     setSelectedStaff(null);
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       assignedSchool: "",
//       status: "active",
//       password: ""
//     });
//     setIsDialogOpen(true);
//   };

//   // =============================
//   // EDIT
//   // =============================
//   const handleEdit = (member) => {
//     setSelectedStaff(member);
//     setFormData({
//       name: member.name,
//       email: member.email,
//       phone: member.phone,
//       assignedSchool: member.assignedSchool,
//       status: member.status,
//       password: ""
//     });
//     setIsDialogOpen(true);
//   };

//   // =============================
//   // SUBMIT (CREATE / UPDATE)
//   // =============================
//   const handleSubmit = async () => {
//     try {
//       if (!selectedStaff && !formData.password) {
//         return toast({
//           title: "Password required",
//           variant: "destructive",
//         });
//       }

//       if (!formData.assignedSchool) {
//         return toast({
//           title: "Please select a school",
//           variant: "destructive",
//         });
//       }

//       if (selectedStaff) {
//         const res = await api.put(`/staff/${selectedStaff._id}`, formData);

//         setStaff((prev) =>
//           prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
//         );

//         toast({ title: "Staff updated successfully" });
//       } else {
//         const res = await api.post("/staff", formData);

//         setStaff((prev) => [...prev, res.data]);

//         toast({ title: "Staff created successfully" });
//       }

//       setIsDialogOpen(false);
//     } catch (err) {
//       toast({
//         title: err?.response?.data?.message || "Operation failed",
//         variant: "destructive",
//       });
//     }
//   };

//   // =============================
//   // VIEW
//   // =============================
//   const handleView = (member) => {
//     setSelectedStaff(member);
//     setIsViewOpen(true);
//   };

//   // =============================
//   // DEACTIVATE
//   // =============================
//   const handleDeactivate = (member) => {
//     setSelectedStaff(member);
//     setIsDeactivateOpen(true);
//   };

//   const confirmDeactivate = async () => {
//     try {
//       const res = await api.patch(`/staff/${selectedStaff._id}/deactivate`);

//       setStaff((prev) =>
//         prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
//       );

//       toast({ title: "Staff deactivated" });
//     } catch {
//       toast({ title: "Failed to deactivate", variant: "destructive" });
//     }
//   };

//   return (
//     <div className="space-y-6 max-w-[80vw]">

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Office Staff</h1>
//           <p className="text-muted-foreground mt-1">
//             Manage office staff members
//           </p>
//         </div>

//         <Button onClick={handleCreate}>
//           <Plus className="mr-2 h-4 w-4" />
//           Add Staff
//         </Button>
//       </div>

//       {/* TABLE */}
//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <DataTable
//           data={staff}
//           columns={[
//             { 
//               key: "staffId", 
//               header: "Staff ID",
//               render: (m) => <TruncatedText text={m.staffId} maxLength={15} />
//             },
//             { 
//               key: "name", 
//               header: "Name",
//               render: (m) => <TruncatedText text={m.name} maxLength={25} />
//             },
//             { 
//               key: "email", 
//               header: "Email",
//               render: (m) => <TruncatedText text={m.email} maxLength={30} />
//             },
//             { 
//               key: "phone", 
//               header: "Phone",
//               render: (m) => <TruncatedText text={m.phone} maxLength={15} />
//             },
//             { 
//               key: "schoolName", 
//               header: "Assigned School",
//               render: (m) => <TruncatedText text={m.schoolName} maxLength={25} />
//             },
//             {
//               key: "status",
//               header: "Status",
//               render: (m) => <StatusBadge status={m.status} />,
//             },
//           ]}
//           searchKey="name"
//           searchPlaceholder="Search staff..."
//           actions={(member) => (
//             <div className="flex gap-2">
//               <Button variant="ghost" size="icon" onClick={() => handleView(member)}>
//                 <Eye className="h-4 w-4" />
//               </Button>

//               <Button variant="ghost" size="icon" onClick={() => handleEdit(member)}>
//                 <Pencil className="h-4 w-4" />
//               </Button>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 disabled={member.status === "inactive"}
//                 onClick={() => handleDeactivate(member)}
//               >
//                 <UserX className="h-4 w-4 text-destructive" />
//               </Button>
//             </div>
//           )}
//         />
//       )}

//       {/* ========================= */}
//       {/* CREATE / EDIT DIALOG */}
//       {/* ========================= */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-lg">
//           <DialogHeader>
//             <DialogTitle>
//               {selectedStaff ? "Edit Staff Member" : "Add New Staff Member"}
//             </DialogTitle>
//             <DialogDescription>
//               {selectedStaff
//                 ? "Update staff information"
//                 : "Enter details for the new staff member"}
//             </DialogDescription>
//           </DialogHeader>

//           <div className="grid gap-4 py-4">

//             <div className="space-y-2">
//               <Label>Full Name</Label>
//               <Input
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Email</Label>
//                 <Input
//                   value={formData.email}
//                   onChange={(e) =>
//                     setFormData({ ...formData, email: e.target.value })
//                   }
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Phone</Label>
//                 <Input
//                   value={formData.phone}
//                   onChange={(e) =>
//                     setFormData({ ...formData, phone: e.target.value })
//                   }
//                 />
//               </div>
//             </div>

//             {/* SELECT SCHOOL */}
//             <div className="space-y-2">
//               <Label>Assigned School</Label>

//               <Select
//                 value={formData.assignedSchool}
//                 onValueChange={(v) =>
//                   setFormData({ ...formData, assignedSchool: v })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select a school" />
//                 </SelectTrigger>

//                 <SelectContent>
//                   {schools.map((school) => (
//                     <SelectItem
//                       key={school._id}
//                       value={school._id}>
//                       {school.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* STATUS */}
//             <div className="space-y-2">
//               <Label>Status</Label>

//               <Select
//                 value={formData.status}
//                 onValueChange={(v) =>
//                   setFormData({ ...formData, status: v })
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue />
//                 </SelectTrigger>

//                 <SelectContent>
//                   <SelectItem value="active">Active</SelectItem>
//                   <SelectItem value="inactive">Inactive</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             {/* PASSWORD — CREATE ONLY */}
//             {!selectedStaff && (
//               <div className="space-y-2">
//                 <Label>Password</Label>
//                 <Input
//                   type="password"
//                   value={formData.password}
//                   onChange={(e) =>
//                     setFormData({ ...formData, password: e.target.value })
//                   }
//                   placeholder="Set login password"
//                 />
//               </div>
//             )}
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
//               Cancel
//             </Button>

//             <Button onClick={handleSubmit}>
//               {selectedStaff ? "Update" : "Create"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* ========================= */}
//       {/* VIEW DIALOG */}
//       {/* ========================= */}
//       <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
//         <DialogContent className="sm:max-w-lg">
//           <DialogHeader>
//             <DialogTitle>Staff Details</DialogTitle>
//           </DialogHeader>

//           {selectedStaff && (
//             <div className="space-y-4">

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Staff ID</p>
//                   <p className="font-medium truncate" title={selectedStaff.staffId}>
//                     {selectedStaff.staffId}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-sm text-muted-foreground">Status</p>
//                   <StatusBadge status={selectedStaff.status} />
//                 </div>
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">Name</p>
//                 <p className="font-medium truncate" title={selectedStaff.name}>
//                   {selectedStaff.name}
//                 </p>
//               </div>

//               <div className="grid grid-cols-2 gap-4">

//                 <div>
//                   <p className="text-sm text-muted-foreground">Email</p>
//                   <p className="font-medium truncate" title={selectedStaff.email}>
//                     {selectedStaff.email}
//                   </p>
//                 </div>

//                 <div>
//                   <p className="text-sm text-muted-foreground">Phone</p>
//                   <p className="font-medium truncate" title={selectedStaff.phone}>
//                     {selectedStaff.phone}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">Assigned School</p>
//                 <p className="font-medium truncate" title={selectedStaff.assignedSchool}>
//                   {selectedStaff.assignedSchool}
//                 </p>
//               </div>

//               <div>
//                 <p className="text-sm text-muted-foreground">Joined</p>
//                 <p className="font-medium">{selectedStaff.joinedAt}</p>
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ========================= */}
//       {/* DEACTIVATE CONFIRM */}
//       {/* ========================= */}
//       <ConfirmDialog
//         open={isDeactivateOpen}
//         onOpenChange={setIsDeactivateOpen}
//         title="Deactivate Staff Member"
//         description={`Are you sure you want to deactivate "${selectedStaff?.name}"?`}
//         confirmText="Deactivate"
//         variant="destructive"
//         onConfirm={confirmDeactivate}
//       />
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "@/api/api";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ConfirmDialog } from "@/components/ConfirmDialog";

import { Plus, Pencil, UserX, Eye, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

// Reusable component for text with ellipsis and tooltip (UI SAFE)
const TruncatedText = ({ text, maxLength = 10 }: any) => {
  if (!text) return <span className="text-muted-foreground">-</span>;

  const needsTruncation = text.length > maxLength;
  const displayText = needsTruncation ? truncate(text, maxLength) : text;

  if (!needsTruncation) return <span>{displayText}</span>;

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          <span className="block max-w-[220px] truncate cursor-help">
            {displayText}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs break-words">
          <p>{text}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default function AdminOfficeStaff() {
  const [staff, setStaff] = useState<any[]>([]);
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeactivateOpen, setIsDeactivateOpen] = useState(false);

  const [selectedStaff, setSelectedStaff] = useState<any>(null);

  // Action locks (UI only)
  const [submitting, setSubmitting] = useState(false);
  const [rowActionLoading, setRowActionLoading] = useState(false);
  const [deactivating, setDeactivating] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    assignedSchool: "",
    status: "active",
    password: "",
  });

  // =============================
  // FETCH STAFF
  // =============================
  const fetchStaff = async () => {
    try {
      setLoading(true);
      const res = await api.get("/staff");
      setStaff(res.data);
    } catch {
      toast({ title: "Failed to load staff", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // =============================
  // FETCH SCHOOLS
  // =============================
  const fetchSchools = async () => {
    try {
      const res = await api.get("/schools");
      setSchools(res.data);
    } catch {
      toast({ title: "Failed to load schools", variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchStaff();
    fetchSchools();
  }, []);

  // =============================
  // CREATE
  // =============================
  const handleCreate = () => {
    if (submitting || rowActionLoading || deactivating) return;

    setSelectedStaff(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      assignedSchool: "",
      status: "active",
      password: "",
    });
    setIsDialogOpen(true);
  };

  // =============================
  // EDIT
  // =============================
  const handleEdit = (member: any) => {
    if (submitting || rowActionLoading || deactivating) return;

    setSelectedStaff(member);
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      assignedSchool: member.assignedSchool,
      status: member.status,
      password: "",
    });
    setIsDialogOpen(true);
  };

  // =============================
  // SUBMIT (CREATE / UPDATE)
  // =============================
  const handleSubmit = async () => {
    if (submitting) return;

    try {
      setSubmitting(true);

      if (!selectedStaff && !formData.password) {
        return toast({
          title: "Password required",
          variant: "destructive",
        });
      }

      if (!formData.assignedSchool) {
        return toast({
          title: "Please select a school",
          variant: "destructive",
        });
      }

      if (selectedStaff) {
        const res = await api.put(`/staff/${selectedStaff._id}`, formData);

        setStaff((prev) =>
          prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
        );

        toast({ title: "Staff updated successfully" });
      } else {
        const res = await api.post("/staff", formData);

        setStaff((prev) => [...prev, res.data]);

        toast({ title: "Staff created successfully" });
      }

      setIsDialogOpen(false);
    } catch (err: any) {
      toast({
        title: err?.response?.data?.message || "Operation failed",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // =============================
  // VIEW
  // =============================
  const handleView = (member: any) => {
    if (submitting || rowActionLoading || deactivating) return;

    setSelectedStaff(member);
    setIsViewOpen(true);
  };

  // =============================
  // DEACTIVATE
  // =============================
  const handleDeactivate = (member: any) => {
    if (submitting || rowActionLoading || deactivating) return;

    setSelectedStaff(member);
    setIsDeactivateOpen(true);
  };

  const confirmDeactivate = async () => {
    if (deactivating) return;

    try {
      setDeactivating(true);

      const res = await api.patch(`/staff/${selectedStaff._id}/deactivate`);

      setStaff((prev) =>
        prev.map((m) => (m._id === selectedStaff._id ? res.data : m))
      );

      toast({ title: "Staff deactivated" });
    } catch {
      toast({ title: "Failed to deactivate", variant: "destructive" });
    } finally {
      setDeactivating(false);
      setIsDeactivateOpen(false);
    }
  };

  return (
    <div className="space-y-6 w-full max-w-full">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold font-heading">Office Staff</h1>
          <p className="text-muted-foreground mt-1">
            Manage office staff members
          </p>
        </div>

        <Button
          onClick={handleCreate}
          disabled={loading || submitting || rowActionLoading || deactivating}
          className="w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Staff
        </Button>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading staff...</span>
          </div>
        </div>
      ) : (
        <DataTable
          data={staff}
          columns={[
            {
              key: "staffId",
              header: "Staff ID",
              render: (m: any) => (
                <TruncatedText text={m.staffId} maxLength={10} />
              ),
            },
            {
              key: "name",
              header: "Name",
              render: (m: any) => <TruncatedText text={m.name} maxLength={10} />,
            },
            {
              key: "email",
              header: "Email",
              render: (m: any) => (
                <TruncatedText text={m.email} maxLength={10} />
              ),
            },
            {
              key: "phone",
              header: "Phone",
              render: (m: any) => (
                <TruncatedText text={m.phone} maxLength={10} />
              ),
            },
            {
              key: "schoolName",
              header: "Assigned School",
              render: (m: any) => (
                <TruncatedText text={m.schoolName} maxLength={10} />
              ),
            },
            {
              key: "status",
              header: "Status",
              render: (m: any) => <StatusBadge status={m.status} />,
            },
          ]}
          searchKey="name"
          searchPlaceholder="Search staff..."
          actions={(member: any) => (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                disabled={submitting || rowActionLoading || deactivating}
                onClick={() => handleView(member)}
              >
                <Eye className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={submitting || rowActionLoading || deactivating}
                onClick={() => handleEdit(member)}
              >
                <Pencil className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={
                  member.status === "inactive" ||
                  submitting ||
                  rowActionLoading ||
                  deactivating
                }
                onClick={() => handleDeactivate(member)}
              >
                <UserX className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          )}
        />
      )}

      {/* ========================= */}
      {/* CREATE / EDIT DIALOG */}
      {/* ========================= */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {selectedStaff ? "Edit Staff Member" : "Add New Staff Member"}
            </DialogTitle>
            <DialogDescription>
              {selectedStaff
                ? "Update staff information"
                : "Enter details for the new staff member"}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            {/* SELECT SCHOOL */}
            <div className="space-y-2">
              <Label>Assigned School</Label>

              <Select
                value={formData.assignedSchool}
                onValueChange={(v) =>
                  setFormData({ ...formData, assignedSchool: v })
                }
                disabled={submitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a school" />
                </SelectTrigger>

                <SelectContent>
                  {schools.map((school: any) => (
                    <SelectItem key={school._id} value={school._id}>
                      {school.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* STATUS */}
            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={formData.status}
                onValueChange={(v) => setFormData({ ...formData, status: v })}
                disabled={submitting}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* PASSWORD — CREATE ONLY */}
            {!selectedStaff && (
              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="Set login password"
                  disabled={submitting}
                />
              </div>
            )}
          </div>

          <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>

            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : selectedStaff ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================= */}
      {/* VIEW DIALOG */}
      {/* ========================= */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Staff Details</DialogTitle>
          </DialogHeader>

          {selectedStaff && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Staff ID</p>
                  <p
                    className="font-medium truncate"
                    title={selectedStaff.staffId}
                  >
                    {truncate(selectedStaff.staffId, 10)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <StatusBadge status={selectedStaff.status} />
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium truncate" title={selectedStaff.name}>
                  {truncate(selectedStaff.name, 10)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p
                    className="font-medium truncate"
                    title={selectedStaff.email}
                  >
                    {truncate(selectedStaff.email, 10)}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p
                    className="font-medium truncate"
                    title={selectedStaff.phone}
                  >
                    {truncate(selectedStaff.phone, 10)}
                  </p>
                </div>
              </div>

              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Assigned School</p>
                <p
                  className="font-medium truncate"
                  title={selectedStaff.assignedSchool}
                >
                  {truncate(selectedStaff.assignedSchool, 10)}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Joined</p>
                <p className="font-medium">{selectedStaff.joinedAt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========================= */}
      {/* DEACTIVATE CONFIRM */}
      {/* ========================= */}
      <ConfirmDialog
        open={isDeactivateOpen}
        onOpenChange={setIsDeactivateOpen}
        title="Deactivate Staff Member"
        description={`Are you sure you want to deactivate "${truncate(
          selectedStaff?.name,
          10
        )}"?`}
        confirmText={deactivating ? "Deactivating..." : "Deactivate"}
        variant="destructive"
        onConfirm={confirmDeactivate}
        disabled={deactivating}
      />
    </div>
  );
}
