// // // import { useEffect, useState } from "react";
// // // import api from "@/api/api";
// // // import { DataTable } from "@/components/DataTable";
// // // import { StatusBadge } from "@/components/StatusBadge";
// // // import { Button } from "@/components/ui/button";

// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogDescription,
// // //   DialogFooter,
// // //   DialogHeader,
// // //   DialogTitle,
// // // } from "@/components/ui/dialog";

// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";

// // // import {
// // //   Select,
// // //   SelectContent,
// // //   SelectItem,
// // //   SelectTrigger,
// // //   SelectValue,
// // // } from "@/components/ui/select";

// // // import { Textarea } from "@/components/ui/textarea";
// // // import { ConfirmDialog } from "@/components/ConfirmDialog";

// // // import { Plus, Pencil, Trash2, Eye } from "lucide-react";
// // // import { toast } from "@/hooks/use-toast";

// // // export default function AdminSchools() {
// // //   const [schools, setSchools] = useState([]);
// // //   const [loading, setLoading] = useState(true);

// // //   const [isDialogOpen, setIsDialogOpen] = useState(false);
// // //   const [isViewOpen, setIsViewOpen] = useState(false);
// // //   const [isDeleteOpen, setIsDeleteOpen] = useState(false);

// // //   const [selectedSchool, setSelectedSchool] = useState(null);

// // //   const [formData, setFormData] = useState({
// // //     name: "",
// // //     email: "",
// // //     phone: "",
// // //     address: "",
// // //     status: "active",
// // //   });

// // //   // =========================
// // //   // LOAD DATA
// // //   // =========================
// // //   const fetchSchools = async () => {
// // //     try {
// // //       setLoading(true);
// // //       const res = await api.get("/schools");
// // //       setSchools(res.data);
// // //     } catch (err) {
// // //       toast({
// // //         title: "Failed to load schools",
// // //         variant: "destructive",
// // //       });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchSchools();
// // //   }, []);

// // //   // =========================
// // //   // CREATE
// // //   // =========================
// // //   const handleCreate = () => {
// // //     setSelectedSchool(null);
// // //     setFormData({
// // //       name: "",
// // //       email: "",
// // //       phone: "",
// // //       address: "",
// // //       status: "active",
// // //     });
// // //     setIsDialogOpen(true);
// // //   };

// // //   // =========================
// // //   // EDIT
// // //   // =========================
// // //   const handleEdit = (school) => {
// // //     setSelectedSchool(school);
// // //     setFormData({
// // //       name: school.name,
// // //       email: school.email,
// // //       phone: school.phone,
// // //       address: school.address,
// // //       status: school.status,
// // //     });
// // //     setIsDialogOpen(true);
// // //   };

// // //   // =========================
// // //   // SUBMIT
// // //   // =========================
// // //   const handleSubmit = async () => {
// // //     try {
// // //       if (selectedSchool) {
// // //         const res = await api.put(`/schools/${selectedSchool._id}`, formData);

// // //         setSchools((prev) =>
// // //           prev.map((s) => (s._id === selectedSchool._id ? res.data : s))
// // //         );

// // //         toast({ title: "School updated successfully" });
// // //       } else {
// // //         const res = await api.post("/schools", formData);
// // //         setSchools((prev) => [...prev, res.data]);

// // //         toast({ title: "School created successfully" });
// // //       }

// // //       setIsDialogOpen(false);
// // //     } catch (err) {
// // //       toast({
// // //         title: "Something went wrong",
// // //         variant: "destructive",
// // //       });
// // //     }
// // //   };

// // //   // =========================
// // //   // VIEW
// // //   // =========================
// // //   const handleView = (school) => {
// // //     setSelectedSchool(school);
// // //     setIsViewOpen(true);
// // //   };

// // //   // =========================
// // //   // DELETE
// // //   // =========================
// // //   const handleDelete = (school) => {
// // //     setSelectedSchool(school);
// // //     setIsDeleteOpen(true);
// // //   };

// // //   const confirmDelete = async () => {
// // //     try {
// // //       if (!selectedSchool) return;

// // //       await api.delete(`/schools/${selectedSchool._id}`);

// // //       setSchools((prev) =>
// // //         prev.filter((s) => s._id !== selectedSchool._id)
// // //       );

// // //       toast({ title: "School deleted", variant: "destructive" });
// // //     } catch {
// // //       toast({
// // //         title: "Delete failed",
// // //         variant: "destructive",
// // //       });
// // //     }
// // //   };

// // //   return (
// // //     <div className="space-y-6">
// // //       {/* HEADER */}
// // //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// // //         <div>
// // //           <h1 className="text-3xl font-bold font-heading">Schools</h1>
// // //           <p className="text-muted-foreground mt-1">
// // //             Manage all registered schools
// // //           </p>
// // //         </div>

// // //         <Button onClick={handleCreate}>
// // //           <Plus className="mr-2 h-4 w-4" />
// // //           Add School
// // //         </Button>
// // //       </div>

// // //       {/* TABLE */}
// // //       {loading ? (
// // //         <p>Loading...</p>
// // //       ) : (
// // //         <DataTable
// // //           data={schools}
// // //           columns={[
// // //             { key: "schoolId", header: "School ID" },
// // //             { key: "name", header: "School Name" },
// // //             { key: "email", header: "Email" },
// // //             { key: "phone", header: "Phone" },
// // //             {
// // //               key: "status",
// // //               header: "Status",
// // //               render: (school) => <StatusBadge status={school.status} />,
// // //             },
// // //           ]}
// // //           searchKey="name"
// // //           searchPlaceholder="Search schools..."
// // //           actions={(school) => (
// // //             <div className="flex gap-2">
// // //               <Button variant="ghost" size="icon" onClick={() => handleView(school)}>
// // //                 <Eye className="h-4 w-4" />
// // //               </Button>

// // //               <Button variant="ghost" size="icon" onClick={() => handleEdit(school)}>
// // //                 <Pencil className="h-4 w-4" />
// // //               </Button>

// // //               <Button variant="ghost" size="icon" onClick={() => handleDelete(school)}>
// // //                 <Trash2 className="h-4 w-4 text-destructive" />
// // //               </Button>
// // //             </div>
// // //           )}
// // //         />
// // //       )}

// // //       {/* CREATE / EDIT DIALOG */}
// // //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// // //         <DialogContent className="sm:max-w-lg">
// // //           <DialogHeader>
// // //             <DialogTitle>
// // //               {selectedSchool ? "Edit School" : "Add New School"}
// // //             </DialogTitle>
// // //             <DialogDescription>
// // //               {selectedSchool
// // //                 ? "Update school information"
// // //                 : "Enter the details for the new school"}
// // //             </DialogDescription>
// // //           </DialogHeader>

// // //           <div className="grid gap-4 py-4">
// // //             <div className="space-y-2">
// // //               <Label>School Name</Label>
// // //               <Input
// // //                 value={formData.name}
// // //                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
// // //               />
// // //             </div>

// // //             <div className="grid grid-cols-2 gap-4">
// // //               <div className="space-y-2">
// // //                 <Label>Email</Label>
// // //                 <Input
// // //                   value={formData.email}
// // //                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
// // //                 />
// // //               </div>

// // //               <div className="space-y-2">
// // //                 <Label>Phone</Label>
// // //                 <Input
// // //                   value={formData.phone}
// // //                   onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
// // //                 />
// // //               </div>
// // //             </div>

// // //             <div className="space-y-2">
// // //               <Label>Address</Label>
// // //               <Textarea
// // //                 value={formData.address}
// // //                 onChange={(e) => setFormData({ ...formData, address: e.target.value })}
// // //               />
// // //             </div>

// // //             <div className="space-y-2">
// // //               <Label>Status</Label>

// // //               <Select
// // //                 value={formData.status}
// // //                 onValueChange={(v) => setFormData({ ...formData, status: v })}
// // //               >
// // //                 <SelectTrigger>
// // //                   <SelectValue />
// // //                 </SelectTrigger>

// // //                 <SelectContent>
// // //                   <SelectItem value="active">Active</SelectItem>
// // //                   <SelectItem value="inactive">Inactive</SelectItem>
// // //                 </SelectContent>
// // //               </Select>
// // //             </div>
// // //           </div>

// // //           <DialogFooter>
// // //             <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
// // //               Cancel
// // //             </Button>

// // //             <Button onClick={handleSubmit}>
// // //               {selectedSchool ? "Update" : "Create"}
// // //             </Button>
// // //           </DialogFooter>
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* VIEW DIALOG */}
// // //       <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
// // //         <DialogContent className="sm:max-w-lg">
// // //           <DialogHeader>
// // //             <DialogTitle>School Details</DialogTitle>
// // //           </DialogHeader>

// // //           {selectedSchool && (
// // //             <div className="space-y-4">
// // //               <div className="grid grid-cols-2 gap-4">
// // //                 <div>
// // //                   <p className="text-sm text-muted-foreground">School ID</p>
// // //                   <p className="font-medium">{selectedSchool.schoolId}</p>
// // //                 </div>

// // //                 <div>
// // //                   <p className="text-sm text-muted-foreground">Status</p>
// // //                   <StatusBadge status={selectedSchool.status} />
// // //                 </div>
// // //               </div>

// // //               <div>
// // //                 <p className="text-sm text-muted-foreground">School Name</p>
// // //                 <p className="font-medium">{selectedSchool.name}</p>
// // //               </div>

// // //               <div className="grid grid-cols-2 gap-4">
// // //                 <div>
// // //                   <p className="text-sm text-muted-foreground">Email</p>
// // //                   <p className="font-medium">{selectedSchool.email}</p>
// // //                 </div>

// // //                 <div>
// // //                   <p className="text-sm text-muted-foreground">Phone</p>
// // //                   <p className="font-medium">{selectedSchool.phone}</p>
// // //                 </div>
// // //               </div>

// // //               <div>
// // //                 <p className="text-sm text-muted-foreground">Address</p>
// // //                 <p className="font-medium">{selectedSchool.address}</p>
// // //               </div>

// // //               <div className="grid grid-cols-3 gap-4">

// // //                 <div>
// // //                   <p className="text-sm text-muted-foreground">Created</p>
// // //                   <p className="font-medium">{selectedSchool.createdAt}</p>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* DELETE CONFIRM */}
// // //       <ConfirmDialog
// // //         open={isDeleteOpen}
// // //         onOpenChange={setIsDeleteOpen}
// // //         title="Delete School"
// // //         description={`Are you sure you want to delete "${selectedSchool?.name}"? This action cannot be undone.`}
// // //         confirmText="Delete"
// // //         variant="destructive"
// // //         onConfirm={confirmDelete}
// // //       />
// // //     </div>
// // //   );
// // // }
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
// // import { Textarea } from "@/components/ui/textarea";

// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";

// // import { ConfirmDialog } from "@/components/ConfirmDialog";
// // import { Plus, Pencil, Trash2 } from "lucide-react";
// // import { toast } from "@/hooks/use-toast";

// // import {
// //   MapContainer,
// //   TileLayer,
// //   Marker,
// //   useMapEvents,
// // } from "react-leaflet";

// // import L, { Icon, LatLngExpression } from "leaflet";

// // const markerIcon: Icon = new L.Icon({
// //   iconUrl:
// //     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-icon.png",
// //   iconSize: [25, 41],
// //   iconAnchor: [12, 41],
// // });

// // export default function AdminSchools() {
// //   const [schools, setSchools] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   const [isDialogOpen, setIsDialogOpen] = useState(false);
// //   const [isDeleteOpen, setIsDeleteOpen] = useState(false);

// //   const [selectedSchool, setSelectedSchool] = useState<any>(null);

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     address: "",
// //     status: "active",
// //     latitude: 17.385,
// //     longitude: 78.4867,
// //   });

// //   // FETCH
// //   const fetchSchools = async () => {
// //     try {
// //       setLoading(true);
// //       const res = await api.get("/schools");
// //       setSchools(res.data);
// //     } catch {
// //       toast({ title: "Failed to load schools", variant: "destructive" });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchSchools();
// //   }, []);

// //   // MAP CLICK HANDLER
// //   function LocationSelector() {
// //     useMapEvents({
// //       click: async (e) => {
// //         const { lat, lng } = e.latlng;

// //         setFormData((prev) => ({
// //           ...prev,
// //           latitude: lat,
// //           longitude: lng,
// //         }));

// //         try {
// //           const res = await fetch(
// //             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
// //           );
// //           const data = await res.json();

// //           if (data?.display_name) {
// //             setFormData((prev) => ({
// //               ...prev,
// //               address: data.display_name,
// //             }));
// //           }
// //         } catch {}
// //       },
// //     });

// //     return null;
// //   }

// //   // CREATE
// //   const handleCreate = () => {
// //     setSelectedSchool(null);
// //     setFormData({
// //       name: "",
// //       email: "",
// //       phone: "",
// //       address: "",
// //       status: "active",
// //       latitude: 17.385,
// //       longitude: 78.4867,
// //     });
// //     setIsDialogOpen(true);
// //   };

// //   // EDIT
// //   const handleEdit = (school: any) => {
// //     setSelectedSchool(school);
// //     setFormData({
// //       name: school.name,
// //       email: school.email,
// //       phone: school.phone,
// //       address: school.address,
// //       status: school.status,
// //       latitude: school.latitude ?? 17.385,
// //       longitude: school.longitude ?? 78.4867,
// //     });
// //     setIsDialogOpen(true);
// //   };

// //   // DELETE
// //   const handleDelete = (school: any) => {
// //     setSelectedSchool(school);
// //     setIsDeleteOpen(true);
// //   };

// //   const confirmDelete = async () => {
// //     try {
// //       await api.delete(`/schools/${selectedSchool._id}`);

// //       setSchools((prev) =>
// //         prev.filter((s) => s._id !== selectedSchool._id)
// //       );

// //       toast({ title: "School deleted", variant: "destructive" });
// //     } catch {
// //       toast({ title: "Delete failed", variant: "destructive" });
// //     }
// //   };

// //   // SUBMIT
// //   const handleSubmit = async () => {
// //     try {
// //       if (selectedSchool) {
// //         const res = await api.put(`/schools/${selectedSchool._id}`, formData);

// //         setSchools((prev) =>
// //           prev.map((s) => (s._id === selectedSchool._id ? res.data : s))
// //         );
// //         toast({ title: "School updated successfully" });
// //       } else {
// //         const res = await api.post("/schools", formData);
// //         setSchools((prev) => [...prev, res.data]);
// //         toast({ title: "School created successfully" });
// //       }

// //       setIsDialogOpen(false);
// //     } catch {
// //       toast({ title: "Something went wrong", variant: "destructive" });
// //     }
// //   };

// //   // MAP CENTER TYPE
// //   const position: LatLngExpression = [
// //     formData.latitude,
// //     formData.longitude,
// //   ];

// //   return (
// //     <div className="space-y-6">
// //       {/* HEADER */}
// //       <div className="flex justify-between">
// //         <h1 className="text-3xl font-bold">Schools</h1>

// //         <Button onClick={handleCreate}>
// //           <Plus className="mr-2 h-4 w-4" /> Add School
// //         </Button>
// //       </div>

// //       {/* TABLE */}
// //       {loading ? (
// //         <p>Loading...</p>
// //       ) : (
// //         <DataTable
// //           data={schools}
// //           columns={[
// //             { key: "schoolId", header: "School ID" },
// //             { key: "name", header: "Name" },
// //             { key: "email", header: "Email" },
// //             { key: "phone", header: "Phone" },
// //             {
// //               key: "status",
// //               header: "Status",
// //               render: (s: any) => <StatusBadge status={s.status} />,
// //             },
// //           ]}
// //           actions={(school: any) => (
// //             <>
// //               <Button variant="ghost" onClick={() => handleEdit(school)}>
// //                 <Pencil size={16} />
// //               </Button>

// //               <Button variant="ghost" onClick={() => handleDelete(school)}>
// //                 <Trash2 size={16} className="text-red-500" />
// //               </Button>
// //             </>
// //           )}
// //         />
// //       )}

// //       {/* DIALOG */}
// //       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
// //         <DialogContent
// //           className="sm:max-w-2xl max-h-[90vh] overflow-y-auto"
// //         >
// //           <DialogHeader>
// //             <DialogTitle>
// //               {selectedSchool ? "Edit School" : "Add School"}
// //             </DialogTitle>

// //             <DialogDescription>
// //               Click the map to set the school location
// //             </DialogDescription>
// //           </DialogHeader>

// //           <div className="grid gap-4 py-4">
// //             {/* NAME */}
// //             <div>
// //               <Label>Name</Label>
// //               <Input
// //                 value={formData.name}
// //                 onChange={(e) =>
// //                   setFormData({ ...formData, name: e.target.value })
// //                 }
// //               />
// //             </div>

// //             {/* CONTACT */}
// //             <div className="grid grid-cols-2 gap-4">
// //               <div>
// //                 <Label>Email</Label>
// //                 <Input
// //                   value={formData.email}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, email: e.target.value })
// //                   }
// //                 />
// //               </div>

// //               <div>
// //                 <Label>Phone</Label>
// //                 <Input
// //                   value={formData.phone}
// //                   onChange={(e) =>
// //                     setFormData({ ...formData, phone: e.target.value })
// //                   }
// //                 />
// //               </div>
// //             </div>

// //             {/* MAP */}
// //             <div>
// //               <Label>Select Location</Label>

// //               <MapContainer
// //                 center={position}
// //                 zoom={13}
// //                 style={{ height: "300px", borderRadius: "10px" }}
// //               >
// //                 <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

// //                 <Marker position={position} icon={markerIcon} />

// //                 <LocationSelector />
// //               </MapContainer>
// //             </div>

// //             {/* ADDRESS */}
// //             <div>
// //               <Label>Address (Auto-filled)</Label>
// //               <Textarea
// //                 value={formData.address}
// //                 onChange={(e) =>
// //                   setFormData({ ...formData, address: e.target.value })
// //                 }
// //               />
// //             </div>

// //             {/* STATUS */}
// //             <div>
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

// //             {/* LAT LNG */}
// //             <div className="grid grid-cols-2 gap-4">
// //               <div>
// //                 <Label>Latitude</Label>
// //                 <Input value={formData.latitude} disabled />
// //               </div>

// //               <div>
// //                 <Label>Longitude</Label>
// //                 <Input value={formData.longitude} disabled />
// //               </div>
// //             </div>
// //           </div>

// //           <DialogFooter>
// //             <Button onClick={handleSubmit}>
// //               {selectedSchool ? "Update" : "Create"}
// //             </Button>
// //           </DialogFooter>
// //         </DialogContent>
// //       </Dialog>

// //       {/* DELETE DIALOG */}
// //       <ConfirmDialog
// //         open={isDeleteOpen}
// //         onOpenChange={setIsDeleteOpen}
// //         title="Delete School"
// //         description="Are you sure you want to delete this school?"
// //         confirmText="Delete"
// //         variant="destructive"
// //         onConfirm={confirmDelete}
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

// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { ConfirmDialog } from "@/components/ConfirmDialog";
// import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
// import { toast } from "@/hooks/use-toast";

// import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

// import L, { Icon, LatLngExpression } from "leaflet";

// /* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
// const truncate = (text?: string, length = 10) =>
//   text && text.length > length ? text.substring(0, length) + "..." : text;

// const markerIcon: Icon = new L.Icon({
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-icon.png",
//   iconSize: [25, 41],
//   iconAnchor: [12, 41],
// });

// export default function AdminSchools() {
//   const [schools, setSchools] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isDeleteOpen, setIsDeleteOpen] = useState(false);

//   const [selectedSchool, setSelectedSchool] = useState<any>(null);

//   // UI locks
//   const [submitting, setSubmitting] = useState(false);
//   const [deleting, setDeleting] = useState(false);
//   const [reverseLoading, setReverseLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     status: "active",
//     latitude: 17.385,
//     longitude: 78.4867,
//   });

//   // FETCH
//   const fetchSchools = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/schools");
//       setSchools(res.data);
//     } catch {
//       toast({ title: "Failed to load schools", variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchSchools();
//   }, []);

//   // MAP CLICK HANDLER
//   function LocationSelector() {
//     useMapEvents({
//       click: async (e) => {
//         const { lat, lng } = e.latlng;

//         setFormData((prev) => ({
//           ...prev,
//           latitude: lat,
//           longitude: lng,
//         }));

//         try {
//           setReverseLoading(true);

//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
//           );
//           const data = await res.json();

//           if (data?.display_name) {
//             setFormData((prev) => ({
//               ...prev,
//               address: data.display_name,
//             }));
//           }
//         } catch {
//           // silent fail (keeping your old behavior)
//         } finally {
//           setReverseLoading(false);
//         }
//       },
//     });

//     return null;
//   }

//   // CREATE
//   const handleCreate = () => {
//     if (submitting || deleting) return;

//     setSelectedSchool(null);
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       address: "",
//       status: "active",
//       latitude: 17.385,
//       longitude: 78.4867,
//     });
//     setIsDialogOpen(true);
//   };

//   // EDIT
//   const handleEdit = (school: any) => {
//     if (submitting || deleting) return;

//     setSelectedSchool(school);
//     setFormData({
//       name: school.name,
//       email: school.email,
//       phone: school.phone,
//       address: school.address,
//       status: school.status,
//       latitude: school.latitude ?? 17.385,
//       longitude: school.longitude ?? 78.4867,
//     });
//     setIsDialogOpen(true);
//   };

//   // DELETE
//   const handleDelete = (school: any) => {
//     if (submitting || deleting) return;

//     setSelectedSchool(school);
//     setIsDeleteOpen(true);
//   };

//   const confirmDelete = async () => {
//     if (deleting) return;

//     try {
//       setDeleting(true);

//       await api.delete(`/schools/${selectedSchool._id}`);

//       setSchools((prev) => prev.filter((s) => s._id !== selectedSchool._id));

//       toast({ title: "School deleted", variant: "destructive" });
//     } catch {
//       toast({ title: "Delete failed", variant: "destructive" });
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // SUBMIT
//   const handleSubmit = async () => {
//     if (submitting) return;

//     try {
//       setSubmitting(true);

//       if (selectedSchool) {
//         const res = await api.put(`/schools/${selectedSchool._id}`, formData);

//         setSchools((prev) =>
//           prev.map((s) => (s._id === selectedSchool._id ? res.data : s))
//         );
//         toast({ title: "School updated successfully" });
//       } else {
//         const res = await api.post("/schools", formData);
//         setSchools((prev) => [...prev, res.data]);
//         toast({ title: "School created successfully" });
//       }

//       setIsDialogOpen(false);
//     } catch {
//       toast({ title: "Something went wrong", variant: "destructive" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // MAP CENTER TYPE
//   const position: LatLngExpression = [formData.latitude, formData.longitude];

//   return (
//     <div className="space-y-6">
//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div className="min-w-0">
//           <h1 className="text-3xl font-bold truncate">Schools</h1>
//         </div>

//         <Button
//           onClick={handleCreate}
//           disabled={loading || submitting || deleting}
//           className="w-full sm:w-auto"
//         >
//           <Plus className="mr-2 h-4 w-4" /> Add School
//         </Button>
//       </div>

//       {/* TABLE */}
//       {loading ? (
//         <div className="flex items-center justify-center rounded-xl border bg-card p-8">
//           <div className="flex items-center gap-3 text-muted-foreground">
//             <Loader2 className="h-5 w-5 animate-spin" />
//             <span className="text-sm">Loading schools...</span>
//           </div>
//         </div>
//       ) : (
//         <DataTable
//           data={schools}
//           columns={[
//             {
//               key: "schoolId",
//               header: "School ID",
//               render: (s: any) => (
//                 <span title={s.schoolId}>{truncate(s.schoolId, 10)}</span>
//               ),
//             },
//             {
//               key: "name",
//               header: "Name",
//               render: (s: any) => (
//                 <span title={s.name}>{truncate(s.name, 10)}</span>
//               ),
//             },
//             {
//               key: "email",
//               header: "Email",
//               render: (s: any) => (
//                 <span title={s.email}>{truncate(s.email, 10)}</span>
//               ),
//             },
//             {
//               key: "phone",
//               header: "Phone",
//               render: (s: any) => (
//                 <span title={s.phone}>{truncate(s.phone, 10)}</span>
//               ),
//             },
//             {
//               key: "status",
//               header: "Status",
//               render: (s: any) => <StatusBadge status={s.status} />,
//             },
//           ]}
//           actions={(school: any) => (
//             <div className="flex gap-2">
//               <Button
//                 variant="ghost"
//                 disabled={submitting || deleting}
//                 onClick={() => handleEdit(school)}
//               >
//                 <Pencil size={16} />
//               </Button>

//               <Button
//                 variant="ghost"
//                 disabled={submitting || deleting}
//                 onClick={() => handleDelete(school)}
//               >
//                 <Trash2 size={16} className="text-red-500" />
//               </Button>
//             </div>
//           )}
//         />
//       )}

//       {/* DIALOG */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>
//               {selectedSchool ? "Edit School" : "Add School"}
//             </DialogTitle>

//             <DialogDescription>
//               Click the map to set the school location
//             </DialogDescription>
//           </DialogHeader>

//           <div className="grid gap-4 py-4">
//             {/* NAME */}
//             <div className="space-y-2">
//               <Label>Name</Label>
//               <Input
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 disabled={submitting}
//               />
//             </div>

//             {/* CONTACT */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Email</Label>
//                 <Input
//                   value={formData.email}
//                   onChange={(e) =>
//                     setFormData({ ...formData, email: e.target.value })
//                   }
//                   disabled={submitting}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Phone</Label>
//                 <Input
//                   value={formData.phone}
//                   onChange={(e) =>
//                     setFormData({ ...formData, phone: e.target.value })
//                   }
//                   disabled={submitting}
//                 />
//               </div>
//             </div>

//             {/* MAP */}
//             <div className="space-y-2">
//               <div className="flex items-center justify-between gap-3">
//                 <Label>Select Location</Label>

//                 {reverseLoading && (
//                   <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                     <Loader2 className="h-3.5 w-3.5 animate-spin" />
//                     Fetching address...
//                   </div>
//                 )}
//               </div>

//               <MapContainer
//                 center={position}
//                 zoom={13}
//                 style={{ height: "300px", borderRadius: "10px" }}
//               >
//                 <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//                 <Marker position={position} icon={markerIcon} />

//                 <LocationSelector />
//               </MapContainer>
//             </div>

//             {/* ADDRESS */}
//             <div className="space-y-2">
//               <Label>Address (Auto-filled)</Label>
//               <Textarea
//                 value={formData.address}
//                 onChange={(e) =>
//                   setFormData({ ...formData, address: e.target.value })
//                 }
//                 disabled={submitting}
//               />
//             </div>

//             {/* STATUS */}
//             <div className="space-y-2">
//               <Label>Status</Label>

//               <Select
//                 value={formData.status}
//                 onValueChange={(v) => setFormData({ ...formData, status: v })}
//                 disabled={submitting}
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

//             {/* LAT LNG */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Latitude</Label>
//                 <Input value={formData.latitude} disabled />
//               </div>

//               <div className="space-y-2">
//                 <Label>Longitude</Label>
//                 <Input value={formData.longitude} disabled />
//               </div>
//             </div>
//           </div>

//           <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
//             <Button
//               onClick={handleSubmit}
//               disabled={submitting}
//               className="w-full sm:w-auto"
//             >
//               {submitting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Please wait...
//                 </>
//               ) : selectedSchool ? (
//                 "Update"
//               ) : (
//                 "Create"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* DELETE DIALOG */}
//       <ConfirmDialog
//         open={isDeleteOpen}
//         onOpenChange={setIsDeleteOpen}
//         title="Delete School"
//         description={`Are you sure you want to delete "${truncate(
//           selectedSchool?.name,
//           10
//         )}"?`}
//         confirmText={deleting ? "Deleting..." : "Delete"}
//         variant="destructive"
//         onConfirm={confirmDelete}
//         loading={deleting}
//         disabled={deleting}
//         closeOnConfirm={false}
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

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

import L, { Icon, LatLngExpression } from "leaflet";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

const markerIcon: Icon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.3/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function AdminSchools() {
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [selectedSchool, setSelectedSchool] = useState<any>(null);

  // UI locks
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [reverseLoading, setReverseLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    status: "active",
    latitude: 17.385,
    longitude: 78.4867,
  });

  // FETCH
  const fetchSchools = async () => {
    try {
      setLoading(true);
      const res = await api.get("/schools");
      setSchools(res.data);
    } catch {
      toast({ title: "Failed to load schools", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  // MAP CLICK HANDLER
  function LocationSelector() {
    useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng;

        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
        }));

        try {
          setReverseLoading(true);

          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
          );
          const data = await res.json();

          if (data?.display_name) {
            setFormData((prev) => ({
              ...prev,
              address: data.display_name,
            }));
          }
        } catch {
          // silent fail (keeping your old behavior)
        } finally {
          setReverseLoading(false);
        }
      },
    });

    return null;
  }

  // CREATE
  const handleCreate = () => {
    if (submitting || deleting) return;

    setSelectedSchool(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      status: "active",
      latitude: 17.385,
      longitude: 78.4867,
    });
    setIsDialogOpen(true);
  };

  // EDIT
  const handleEdit = (school: any) => {
    if (submitting || deleting) return;

    setSelectedSchool(school);
    setFormData({
      name: school.name,
      email: school.email,
      phone: school.phone,
      address: school.address,
      status: school.status,
      latitude: school.latitude ?? 17.385,
      longitude: school.longitude ?? 78.4867,
    });
    setIsDialogOpen(true);
  };

  // DELETE
  const handleDelete = (school: any) => {
    if (submitting || deleting) return;

    setSelectedSchool(school);
    setIsDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (deleting) return;

    try {
      setDeleting(true);

      await api.delete(`/schools/${selectedSchool._id}`);

      setSchools((prev) => prev.filter((s) => s._id !== selectedSchool._id));

      toast({ title: "School deleted", variant: "destructive" });
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  };

  // SUBMIT
  const handleSubmit = async () => {
    if (submitting) return;

    try {
      setSubmitting(true);

      if (selectedSchool) {
        const res = await api.put(`/schools/${selectedSchool._id}`, formData);

        setSchools((prev) =>
          prev.map((s) => (s._id === selectedSchool._id ? res.data : s))
        );
        toast({ title: "School updated successfully" });
      } else {
        const res = await api.post("/schools", formData);
        setSchools((prev) => [...prev, res.data]);
        toast({ title: "School created successfully" });
      }

      setIsDialogOpen(false);
    } catch {
      toast({ title: "Something went wrong", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  // MAP CENTER TYPE
  const position: LatLngExpression = [formData.latitude, formData.longitude];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold truncate">Schools</h1>
        </div>

        <Button
          onClick={handleCreate}
          disabled={loading || submitting || deleting}
          className="w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" /> Add School
        </Button>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border bg-card p-8">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Loading schools...</span>
          </div>
        </div>
      ) : (
        <DataTable
          data={schools}
          columns={[
            {
              key: "schoolId",
              header: "School ID",
              render: (s: any) => (
                <span title={s.schoolId}>{truncate(s.schoolId, 10)}</span>
              ),
            },
            {
              key: "name",
              header: "Name",
              render: (s: any) => (
                <span title={s.name}>{truncate(s.name, 10)}</span>
              ),
            },
            {
              key: "email",
              header: "Email",
              render: (s: any) => (
                <span title={s.email}>{truncate(s.email, 10)}</span>
              ),
            },
            {
              key: "phone",
              header: "Phone",
              render: (s: any) => (
                <span title={s.phone}>{truncate(s.phone, 10)}</span>
              ),
            },
            {
              key: "status",
              header: "Status",
              render: (s: any) => <StatusBadge status={s.status} />,
            },
          ]}
          actions={(school: any) => (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                disabled={submitting || deleting}
                onClick={() => handleEdit(school)}
              >
                <Pencil size={16} />
              </Button>

              <Button
                variant="ghost"
                disabled={submitting || deleting}
                onClick={() => handleDelete(school)}
              >
                <Trash2 size={16} className="text-red-500" />
              </Button>
            </div>
          )}
        />
      )}

      {/* DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedSchool ? "Edit School" : "Add School"}
            </DialogTitle>

            <DialogDescription>
              Click the map to set the school location
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {/* NAME */}
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                disabled={submitting}
              />
            </div>

            {/* CONTACT */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  disabled={submitting}
                />
              </div>

              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  disabled={submitting}
                />
              </div>
            </div>

            {/* MAP */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <Label>Select Location</Label>

                {reverseLoading && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Fetching address...
                  </div>
                )}
              </div>

              <MapContainer
                center={position}
                zoom={13}
                style={{ height: "300px", borderRadius: "10px" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                <Marker position={position} icon={markerIcon} />

                <LocationSelector />
              </MapContainer>
            </div>

            {/* ADDRESS */}
            <div className="space-y-2">
              <Label>Address (Auto-filled)</Label>
              <Textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                disabled={submitting}
              />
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

            {/* LAT LNG */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Latitude</Label>
                <Input value={formData.latitude} disabled />
              </div>

              <div className="space-y-2">
                <Label>Longitude</Label>
                <Input value={formData.longitude} disabled />
              </div>
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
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
              ) : selectedSchool ? (
                "Update"
              ) : (
                "Create"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* DELETE DIALOG */}
      <ConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete School"
        description={`Are you sure you want to delete "${truncate(
          selectedSchool?.name,
          10
        )}"?`}
        confirmText={deleting ? "Deleting..." : "Delete"}
        variant="destructive"
        onConfirm={confirmDelete}
        loading={deleting}
        disabled={deleting}
        closeOnConfirm={false}
      />
    </div>
  );
}
