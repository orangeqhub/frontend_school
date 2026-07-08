// // // import { useState, useEffect } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import api from "@/api/api";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import {
// // //   Card,
// // //   CardContent,
// // //   CardDescription,
// // //   CardHeader,
// // //   CardTitle,
// // // } from "@/components/ui/card";
// // // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // // import { GraduationCap, Shield, Users, BookOpen, User } from "lucide-react";
// // // import type { UserRole } from "@/types";
// // // import { cn } from "@/lib/utils";

// // // const roles: {
// // //   value: UserRole;
// // //   label: string;
// // //   icon: React.ElementType;
// // //   color: string;
// // // }[] = [
// // //   { value: "admin", label: "Admin", icon: Shield, color: "text-admin" },
// // //   { value: "staff", label: "Office Staff", icon: Users, color: "text-staff" },
// // //   { value: "teacher", label: "Teacher", icon: BookOpen, color: "text-teacher" },
// // //   { value: "student", label: "Student", icon: User, color: "text-student" },
// // // ];

// // // const rolePaths: Record<UserRole, string> = {
// // //   admin: "/admin/dashboard",
// // //   staff: "/staff/dashboard",
// // //   teacher: "/teacher/dashboard",
// // //   student: "/student/dashboard",
// // // };

// // // export default function LoginPage() {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState("");
// // //   const navigate = useNavigate();

// // //   // Detect domain
// // //   const hostname = window.location.hostname;

// // //   // Roles visible based on domain
// // //   const visibleRoles =
// // //     hostname === "edumanage.iamkrishna.info"
// // //       ? roles.filter((r) => r.value !== "admin")
// // //       : roles;

// // //   // Ensure selected role is valid for this domain
// // //   useEffect(() => {
// // //     if (!visibleRoles.some((r) => r.value === selectedRole)) {
// // //       setSelectedRole(visibleRoles[0].value);
// // //     }
// // //   }, [hostname]);

// // //   const handleSubmit = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     setError("");
// // //     setLoading(true);

// // //     try {
// // //       const res = await api.post("/auth/login", {
// // //         email,
// // //         password,
// // //         role: selectedRole,
// // //       });

// // //       localStorage.setItem("studentId", res.data.studentId);
// // //       localStorage.setItem("teacherId", res.data.teacherId);
// // //       localStorage.setItem("staffId", res.data.staffId);

// // //       localStorage.setItem("token", res.data.token);
// // //       localStorage.setItem("role", res.data.role);
// // //       localStorage.setItem("schoolid", res.data.schoolid);
// // //       localStorage.setItem("email", res.data.email);
// // //       localStorage.setItem("name", res.data.name);
// // //       localStorage.setItem("_id", res.data._id);

// // //       navigate(rolePaths[selectedRole]);
// // //     } catch (err: any) {
// // //       if (err?.response) {
// // //         setError(err.response.data?.message || "Login failed");
// // //       } else {
// // //         setError("Server not reachable. Is backend running?");
// // //       }
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   return (
// // //     <div
// // //       className="min-h-screen flex items-center justify-center p-4
// // //   bg-background
// // //   bg-[linear-gradient(45deg,hsl(var(--muted-foreground)/0.08)_25%,transparent_25%,transparent_50%,hsl(var(--muted-foreground)/0.08)_50%,hsl(var(--muted-foreground)/0.08)_75%,transparent_75%,transparent)]
// // //   [background-size:40px_40px]"
// // //     >
// // //       {" "}
// // //       <Card className="w-full max-w-md shadow-lg">
// // //         <CardHeader className="text-center space-y-4">
// // //           <div className="mx-auto w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
// // //             <GraduationCap className="h-8 w-8 text-primary-foreground" />
// // //           </div>
// // //           <div>
// // //             <CardTitle className="text-2xl font-heading">
// // //               Welcome to EduManage
// // //             </CardTitle>
// // //             <CardDescription>Student Management System</CardDescription>
// // //           </div>
// // //         </CardHeader>

// // //         <CardContent>
// // //           <form onSubmit={handleSubmit} className="space-y-6">
// // //             {error && (
// // //               <p className="text-red-500 text-sm text-center">{error}</p>
// // //             )}

// // //             <div className="space-y-2">
// // //               <Label htmlFor="email">Email</Label>
// // //               <Input
// // //                 id="email"
// // //                 type="email"
// // //                 placeholder="Enter your email"
// // //                 value={email}
// // //                 onChange={(e) => setEmail(e.target.value)}
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="space-y-2">
// // //               <Label htmlFor="password">Password</Label>
// // //               <Input
// // //                 id="password"
// // //                 type="password"
// // //                 placeholder="Enter your password"
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="space-y-3">
// // //               <Label>Login as</Label>
// // //               <RadioGroup
// // //                 value={selectedRole}
// // //                 onValueChange={(value) => setSelectedRole(value as UserRole)}
// // //                 className="grid grid-cols-2 gap-3"
// // //               >
// // //                 {visibleRoles.map((role) => (
// // //                   <Label
// // //                     key={role.value}
// // //                     htmlFor={role.value}
// // //                     className={cn(
// // //                       "flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all",
// // //                       selectedRole === role.value
// // //                         ? "border-primary bg-primary/5"
// // //                         : "border-border hover:border-muted-foreground/50"
// // //                     )}
// // //                   >
// // //                     <RadioGroupItem
// // //                       value={role.value}
// // //                       id={role.value}
// // //                       className="sr-only"
// // //                     />
// // //                     <role.icon className={cn("h-5 w-5", role.color)} />
// // //                     <span className="text-sm font-medium">{role.label}</span>
// // //                   </Label>
// // //                 ))}
// // //               </RadioGroup>
// // //             </div>

// // //             <Button type="submit" className="w-full" disabled={loading}>
// // //               {loading ? "Signing in..." : "Sign In"}
// // //             </Button>
// // //           </form>
// // //         </CardContent>
// // //       </Card>
// // //     </div>
// // //   );
// // // }

// // import { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import api from "@/api/api";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import {
// //   Card,
// //   CardContent,
// //   CardDescription,
// //   CardHeader,
// //   CardTitle,
// // } from "@/components/ui/card";
// // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // import { GraduationCap, Shield, Users, BookOpen, User } from "lucide-react";
// // import type { UserRole } from "@/types";
// // import { cn } from "@/lib/utils";

// // const roles: {
// //   value: UserRole;
// //   label: string;
// //   icon: React.ElementType;
// //   color: string;
// // }[] = [
// //   { value: "admin", label: "Admin", icon: Shield, color: "text-admin" },
// //   { value: "staff", label: "Office Staff", icon: Users, color: "text-staff" },
// //   { value: "teacher", label: "Teacher", icon: BookOpen, color: "text-teacher" },
// //   { value: "student", label: "Student", icon: User, color: "text-student" },
// // ];

// // export const rolePaths: Record<UserRole, string> = {
// //   admin: "/admin/dashboard",
// //   staff: "/staff/dashboard",
// //   teacher: "/teacher/dashboard",
// //   student: "/student/dashboard",
// // };

// // export default function LoginPage() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();
// //   const [profiles, setProfiles] = useState<any[]>([]);

// //   useEffect(() => {
// //     const stored = JSON.parse(localStorage.getItem("profiles") || "[]");
// //     setProfiles(stored);
// //   }, []);

// //   const switchProfile = (p: any) => {
// //     localStorage.setItem("token", p.token);
// //     localStorage.setItem("role", p.role);
// //     localStorage.setItem("_id", p._id);
// //     localStorage.setItem("name", p.name);
// //     localStorage.setItem("email", p.email || "");
// //     localStorage.setItem("studentId", p.studentId || "");
// //     localStorage.setItem("teacherId", p.teacherId || "");
// //     localStorage.setItem("staffId", p.staffId || "");
// //     localStorage.setItem("schoolid", p.schoolid || "");

// //     navigate(rolePaths[p.role]);
// //   };

// //   // Detect domain
// //   const hostname = window.location.hostname;

// //   // Roles visible based on domain
// //   const visibleRoles =
// //     (hostname === "edumanage.iamkrishna.info" ||hostname ===  "dev.edumanage.iamkrishna.info")
// //       ? roles.filter((r) => r.value !== "admin")
// //       : roles;

// //   // Ensure selected role is valid for this domain
// //   useEffect(() => {
// //     if (!visibleRoles.some((r) => r.value === selectedRole)) {
// //       setSelectedRole(visibleRoles[0].value);
// //     }
// //   }, [hostname]);

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setError("");
// //     setLoading(true);

// //     try {
// //       let profiles = await JSON.parse(localStorage.getItem("profiles")) || [];
// //       const existing = profiles.find(
// //         (p: any) => p.email === email && p.role === selectedRole
// //       );

// //       if (existing && existing.role === selectedRole) {
// //         alert(
// //           `You are already logged in as ${existing.name}`
// //         );
// //         localStorage.setItem("studentId", existing.studentId);
// //         localStorage.setItem("teacherId", existing.teacherId);
// //         localStorage.setItem("staffId", existing.staffId);
// //         localStorage.setItem("token", existing.token);
// //         localStorage.setItem("role", existing.role);
// //         localStorage.setItem("schoolid", existing.schoolid);
// //         localStorage.setItem("email", existing.email);
// //         localStorage.setItem("name", existing.name);
// //         localStorage.setItem("_id", existing._id);
// //         navigate(rolePaths[existing.role]);
// //       }
// //       const res = await api.post("/auth/login", {
// //         email,
// //         password,
// //         role: selectedRole,
// //       });

// //       localStorage.setItem("studentId", res.data.studentId);
// //       localStorage.setItem("teacherId", res.data.teacherId);
// //       localStorage.setItem("staffId", res.data.staffId);
// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);
// //       localStorage.setItem("schoolid", res.data.schoolid);
// //       localStorage.setItem("email", res.data.email);
// //       localStorage.setItem("name", res.data.name);
// //       localStorage.setItem("_id", res.data._id);

// //       const profile = {
// //         studentId: res.data.studentId,
// //         teacherId: res.data.teacherId,
// //         staffId: res.data.staffId,
// //         token: res.data.token,
// //         schoolid: res.data.schoolid,
// //         email: res.data.email,
// //         name: res.data.name,
// //         _id: res.data._id,
// //         role: res.data.role,
// //       };

// //       profiles = JSON.parse(localStorage.getItem("profiles")) || [];
// //       console.log(profiles);
// //       profiles.push(profile);
// //       localStorage.setItem("profiles", JSON.stringify(profiles));

// //       navigate(rolePaths[selectedRole]);
// //     } catch (err: any) {
// //       if (err?.response) {
// //         setError(err.response.data?.message || "Login failed");
// //       } else {
// //         setError("Server not reachable. Is backend running?");
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen max-h-[100vh] flex">
// //       {/* Left Section - Branding */}
// //       <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 items-center justify-center relative overflow-hidden">
// //         {/* Subtle background pattern */}
// //         <div className="absolute inset-0 opacity-10">
// //           <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--primary-foreground))_25%,transparent_25%,transparent_50%,hsl(var(--primary-foreground))_50%,hsl(var(--primary-foreground))_75%,transparent_75%,transparent)] [background-size:60px_60px]" />
// //         </div>

// //         {/* Content */}
// //         <div className="relative z-10 text-center space-y-8">
// //           <div className="mx-auto w-24 h-24 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20">
// //             <GraduationCap className="h-14 w-14 text-primary-foreground" />
// //           </div>

// //           <div className="space-y-3">
// //             <h1 className="text-5xl font-heading font-bold text-primary-foreground">
// //               EduManage
// //             </h1>
// //             <p className="text-xl text-primary-foreground/90 font-light">
// //               Student Management System
// //             </p>
// //           </div>

// //           <div className="pt-8 text-primary-foreground/70 text-sm max-w-md mx-auto">
// //             Streamline your educational institution with our comprehensive
// //             management solution
// //           </div>
// //         </div>
// //       </div>

// //       {/* Right Section - Login Form */}
// //       <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
// //         <div className="w-full max-w-md">
// //           {/* Mobile Logo */}
// //           <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
// //             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
// //               <GraduationCap className="h-6 w-6 text-primary-foreground" />
// //             </div>
// //             <h2 className="text-2xl font-heading font-bold">EduManage</h2>
// //           </div>

// //           {/* {profiles.length > 0 && (
// //             <Card className="mb-8">
// //               <CardHeader>
// //                 <CardTitle>Continue as</CardTitle>
// //                 <CardDescription>
// //                   Choose an existing profile to continue
// //                 </CardDescription>
// //               </CardHeader>

// //               <CardContent className="space-y-3">
// //                 {profiles.map((p: any) => (
// //                   <button
// //                     key={p._id}
// //                     onClick={() => switchProfile(p)}
// //                     className="w-full flex items-center gap-3 p-3 border rounded-lg hover:bg-muted transition"
// //                   >
// //                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
// //                       {p.name?.charAt(0)}
// //                     </div>

// //                     <div className="flex-1 text-left">
// //                       <p className="font-medium">{p.name}</p>
// //                       <p className="text-xs text-muted-foreground capitalize">
// //                         {p.role}
// //                       </p>
// //                     </div>

// //                     <span className="text-xs text-primary font-medium">
// //                       Switch
// //                     </span>
// //                   </button>

// //                 ))}
// //               </CardContent>
// //             </Card>
// //           )} */}

// //           <Card className="border-0 shadow-none p-7">
// //             <CardHeader className="space-y-1 px-0">
// //               <CardTitle className="text-2xl font-heading">
// //                 Welcome back
// //               </CardTitle>
// //               <CardDescription>
// //                 Sign in to your account to continue
// //               </CardDescription>
// //             </CardHeader>

// //             <CardContent className="px-0">
// //               <form onSubmit={handleSubmit} className="space-y-5">
// //                 {error && (
// //                   <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
// //                     <p className="text-destructive text-sm">{error}</p>
// //                   </div>
// //                 )}

// //                 <div className="space-y-2">
// //                   <Label htmlFor="email">Email</Label>
// //                   <Input
// //                     id="email"
// //                     type="email"
// //                     placeholder="Enter your email"
// //                     value={email}
// //                     onChange={(e) => setEmail(e.target.value)}
// //                     required
// //                   />
// //                 </div>

// //                 <div className="space-y-2">
// //                   <Label htmlFor="password">Password</Label>
// //                   <Input
// //                     id="password"
// //                     type="password"
// //                     placeholder="Enter your password"
// //                     value={password}
// //                     onChange={(e) => setPassword(e.target.value)}
// //                     required
// //                   />
// //                 </div>

// //                 <div className="space-y-3">
// //                   <Label>Login as</Label>
// //                   <RadioGroup
// //                     value={selectedRole}
// //                     onValueChange={(value) =>
// //                       setSelectedRole(value as UserRole)
// //                     }
// //                     className="grid grid-cols-2 gap-3"
// //                   >
// //                     {visibleRoles.map((role) => (
// //                       <Label
// //                         key={role.value}
// //                         htmlFor={role.value}
// //                         className={cn(
// //                           "flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all",
// //                           selectedRole === role.value
// //                             ? "border-primary bg-primary/5"
// //                             : "border-border hover:border-muted-foreground/50"
// //                         )}
// //                       >
// //                         <RadioGroupItem
// //                           value={role.value}
// //                           id={role.value}
// //                           className="sr-only"
// //                         />
// //                         <role.icon className={cn("h-5 w-5", role.color)} />
// //                         <span className="text-sm font-medium">
// //                           {role.label}
// //                         </span>
// //                       </Label>
// //                     ))}
// //                   </RadioGroup>
// //                 </div>

// //                 <Button type="submit" className="w-full" disabled={loading}>
// //                   {loading ? "Signing in..." : "Sign In"}
// //                 </Button>
// //               </form>
// //             </CardContent>
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState, useEffect } from "react";
// import { useNavigate, Navigate } from "react-router-dom";
// import api from "@/api/api";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { GraduationCap, Shield, Users, BookOpen, User } from "lucide-react";
// import type { UserRole } from "@/types";
// import { cn } from "@/lib/utils";
// import { useAuth } from "@/contexts/AuthContext";

// const roles: {
//   value: UserRole;
//   label: string;
//   icon: React.ElementType;
//   color: string;
// }[] = [
//   { value: "admin", label: "Admin", icon: Shield, color: "text-admin" },
//   { value: "staff", label: "Office Staff", icon: Users, color: "text-staff" },
//   { value: "teacher", label: "Teacher", icon: BookOpen, color: "text-teacher" },
//   { value: "student", label: "Student", icon: User, color: "text-student" },
// ];

// export const rolePaths: Record<UserRole, string> = {
//   admin: "/admin/dashboard",
//   staff: "/staff/dashboard",
//   teacher: "/teacher/dashboard",
//   student: "/student/dashboard",
// };

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { user, login, isAuthenticated } = useAuth();

//   // Redirect if already authenticated

//   // Detect domain
//   const hostname = window.location.hostname;

//   // Roles visible based on domain
//   const visibleRoles =
//     hostname === "edumanage.iamkrishna.info" ||
//     hostname === "dev.edumanage.iamkrishna.info"
//       ? roles.filter((r) => r.value !== "admin")
//       : roles;

//   // Ensure selected role is valid for this domain
//   useEffect(() => {
//     if (!visibleRoles.some((r) => r.value === selectedRole)) {
//       setSelectedRole(visibleRoles[0].value);
//     }
//   }, [hostname, selectedRole, visibleRoles]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const res = await api.post("/auth/login", {
//         email,
//         password,
//         role: selectedRole,
//       });

//       const userData = {
//         _id: res.data._id,
//         name: res.data.name,
//         email: res.data.email,
//         role: res.data.role,
//         token: res.data.token,
//         schoolid: res.data.schoolid,
//         studentId: res.data.studentId,
//         teacherId: res.data.teacherId,
//         staffId: res.data.staffId,
//       };

//       // Use context login method
//       login(userData);

//       // Navigate to appropriate dashboard
//       navigate(rolePaths[selectedRole]);
//     } catch (err: any) {
//       if (err?.response) {
//         setError(err.response.data?.message || "Login failed");
//       } else {
//         setError("Server not reachable. Is backend running?");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen max-h-[100vh] flex">
//       {/* Left Section - Branding */}
//       <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 items-center justify-center relative overflow-hidden">
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--primary-foreground))_25%,transparent_25%,transparent_50%,hsl(var(--primary-foreground))_50%,hsl(var(--primary-foreground))_75%,transparent_75%,transparent)] [background-size:60px_60px]" />
//         </div>

//         <div className="relative z-10 text-center space-y-8">
//           <div className="mx-auto w-24 h-24 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20">
//             <GraduationCap className="h-14 w-14 text-primary-foreground" />
//           </div>

//           <div className="space-y-3">
//             <h1 className="text-5xl font-heading font-bold text-primary-foreground">
//               EduManage
//             </h1>
//             <p className="text-xl text-primary-foreground/90 font-light">
//               Student Management System
//             </p>
//           </div>

//           <div className="pt-8 text-primary-foreground/70 text-sm max-w-md mx-auto">
//             Streamline your educational institution with our comprehensive
//             management solution
//           </div>
//         </div>
//       </div>

//       {/* Right Section - Login Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
//         <div className="w-full max-w-md">
//           <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
//             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
//               <GraduationCap className="h-6 w-6 text-primary-foreground" />
//             </div>
//             <h2 className="text-2xl font-heading font-bold">EduManage</h2>
//           </div>

//           <Card className="border-0 shadow-none p-7">
//             <CardHeader className="space-y-1 px-0">
//               <CardTitle className="text-2xl font-heading">
//                 Welcome back
//               </CardTitle>
//               <CardDescription>
//                 Sign in to your account to continue
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="px-0">
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 {error && (
//                   <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
//                     <p className="text-destructive text-sm">{error}</p>
//                   </div>
//                 )}

//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email</Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password">Password</Label>
//                   <Input
//                     id="password"
//                     type="password"
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-3">
//                   <Label>Login as</Label>
//                   <RadioGroup
//                     value={selectedRole}
//                     onValueChange={(value) =>
//                       setSelectedRole(value as UserRole)
//                     }
//                     className="grid grid-cols-2 gap-3"
//                   >
//                     {visibleRoles.map((role) => (
//                       <Label
//                         key={role.value}
//                         htmlFor={role.value}
//                         className={cn(
//                           "flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all",
//                           selectedRole === role.value
//                             ? "border-primary bg-primary/5"
//                             : "border-border hover:border-muted-foreground/50"
//                         )}
//                       >
//                         <RadioGroupItem
//                           value={role.value}
//                           id={role.value}
//                           className="sr-only"
//                         />
//                         <role.icon className={cn("h-5 w-5", role.color)} />
//                         <span className="text-sm font-medium">
//                           {role.label}
//                         </span>
//                       </Label>
//                     ))}
//                   </RadioGroup>
//                 </div>

//                 <Button type="submit" className="w-full" disabled={loading}>
//                   {loading ? "Signing in..." : "Sign In"}
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  GraduationCap,
  Shield,
  Users,
  BookOpen,
  User,
  ArrowLeft,
} from "lucide-react";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, EyeOff } from "lucide-react";

const roles: {
  value: UserRole;
  label: string;
  icon: React.ElementType;
  color: string;
}[] = [
  { value: "admin", label: "Admin", icon: Shield, color: "text-admin" },
  { value: "staff", label: "Office Staff", icon: Users, color: "text-staff" },
  { value: "teacher", label: "Teacher", icon: BookOpen, color: "text-teacher" },
  { value: "student", label: "Student", icon: User, color: "text-student" },
];

export const rolePaths: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  staff: "/staff/dashboard",
  teacher: "/teacher/dashboard",
  student: "/student/dashboard",
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  // Detect domain
  const hostname = window.location.hostname;

  // Roles visible based on domain
  const visibleRoles =
    hostname === "edumanage.iamkrishna.info" ||
    hostname === "dev.edumanage.iamkrishna.info"
      ? roles.filter((r) => r.value !== "admin")
      : roles;

  // Ensure selected role is valid for this domain
  useEffect(() => {
    if (!visibleRoles.some((r) => r.value === selectedRole)) {
      setSelectedRole(visibleRoles[0].value);
    }
  }, [hostname, selectedRole, visibleRoles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
        role: selectedRole,
      });

      const userData = {
        _id: res.data._id,
        name: res.data.name,
        email: res.data.email,
        role: res.data.role,
        token: res.data.token,
        schoolid: res.data.schoolid,
        studentId: res.data.studentId,
        teacherId: res.data.teacherId,
        staffId: res.data.staffId,
      };

      // Save user in context
      login(userData);

      // Navigate to appropriate dashboard
      navigate(rolePaths[selectedRole]);
    } catch (err: any) {
      if (err?.response) {
        setError(err.response.data?.message || "Login failed");
      } else {
        setError("Server not reachable. Is backend running?");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen max-h-[100vh] flex">
      {/* Left Section - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,hsl(var(--primary-foreground))_25%,transparent_25%,transparent_50%,hsl(var(--primary-foreground))_50%,hsl(var(--primary-foreground))_75%,transparent_75%,transparent)] [background-size:60px_60px]" />
        </div>

        <div className="relative z-10 text-center space-y-8">
          <div className="mx-auto w-24 h-24 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20">
            <GraduationCap className="h-14 w-14 text-primary-foreground" />
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl font-heading font-bold text-primary-foreground">
              EduManage
            </h1>
            <p className="text-xl text-primary-foreground/90 font-light">
              Student Management System
            </p>
          </div>

          <div className="pt-8 text-primary-foreground/70 text-sm max-w-md mx-auto">
            Streamline your educational institution with our comprehensive
            management solution
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-heading font-bold">EduManage</h2>
          </div>

          {/* ✅ Back Button (ONLY previous page) */}
          <div className="mb-4">
            <Button
              type="button"
              variant="ghost"
              className="px-0"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>

          <Card className="border-0 shadow-none p-7">
            <CardHeader className="space-y-1 px-0">
              <CardTitle className="text-2xl font-heading">
                Welcome back
              </CardTitle>
              <CardDescription>
                Sign in to your account to continue
              </CardDescription>
            </CardHeader>

            <CardContent className="px-0">
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-destructive text-sm">{error}</p>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pr-10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Role Select */}
                <div className="space-y-3">
                  <Label>Login as</Label>
                  <RadioGroup
                    value={selectedRole}
                    onValueChange={(value) =>
                      setSelectedRole(value as UserRole)
                    }
                    className="grid grid-cols-2 gap-3"
                  >
                    {visibleRoles.map((role) => (
                      <Label
                        key={role.value}
                        htmlFor={role.value}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border-2 p-3 cursor-pointer transition-all",
                          selectedRole === role.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-muted-foreground/50",
                        )}
                      >
                        <RadioGroupItem
                          value={role.value}
                          id={role.value}
                          className="sr-only"
                        />
                        <role.icon className={cn("h-5 w-5", role.color)} />
                        <span className="text-sm font-medium">
                          {role.label}
                        </span>
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                {/* Submit */}
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
