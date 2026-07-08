// // import { Link, useLocation, useNavigate } from "react-router-dom";
// // import { cn } from "@/lib/utils";
// // import { Button } from "@/components/ui/button";
// // import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// // import {
// //   DropdownMenu,
// //   DropdownMenuContent,
// //   DropdownMenuItem,
// //   DropdownMenuLabel,
// //   DropdownMenuSeparator,
// //   DropdownMenuTrigger,
// // } from "@/components/ui/dropdown-menu";
// // import {
// //   LayoutDashboard,
// //   School,
// //   Users,
// //   UserCog,
// //   GraduationCap,
// //   Calendar,
// //   ClipboardCheck,
// //   FileText,
// //   CreditCard,
// //   BarChart3,
// //   Settings,
// //   LogOut,
// //   Menu,
// //   X,
// //   User,
// //   BookOpen,
// //   Clock,
// //   Ticket,
// //   NotebookPen,
// //   NotebookTabs,
// //   GitGraph,
// //   UserCircle,
// // } from "lucide-react";
// // import { useEffect, useState } from "react";
// // import type { UserRole } from "@/types";
// // import { rolePaths } from "@/pages/LoginPage";

// // interface NavItem {
// //   label: string;
// //   path: string;
// //   icon: React.ElementType;
// // }

// // const navigationConfig: Record<UserRole, NavItem[]> = {
// //   admin: [
// //     { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
// //     { label: "Schools", path: "/admin/schools", icon: School },
// //     { label: "Office Staff", path: "/admin/office-staff", icon: UserCog },
// //     { label: "Reports", path: "/admin/reports", icon: BarChart3 },
// //     { label: "Settings", path: "/admin/settings", icon: Settings },
// //   ],
// //   staff: [
// //     { label: "Dashboard", path: "/staff/dashboard", icon: LayoutDashboard },
// //     { label: "Students", path: "/staff/students", icon: GraduationCap },
// //     { label: "Teachers", path: "/staff/teachers", icon: Users },
// //     { label: "Classes", path: "/staff/classes", icon: BookOpen },
// //     { label: "Timetable", path: "/staff/timetable", icon: Calendar },
// //     { label: "Attendance", path: "/staff/attendance", icon: ClipboardCheck },
// //     { label: "Ranking", path: "/staff/ranking", icon: GitGraph },
// //     { label: "Marks", path: "/staff/marks", icon: FileText },
// //     { label: "Fees", path: "/staff/fees", icon: CreditCard },
// //     { label: "Notices", path: "/staff/Notices", icon: NotebookPen },
// //     { label: "Reports", path: "/staff/reports", icon: BarChart3 },
// //         { label: "Profile", path: "/Profile", icon: UserCircle },

// //   ],
// //   teacher: [
// //     { label: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
// //     { label: "Schedule", path: "/teacher/schedule", icon: Clock },
// //     {
// //       label: "Mark Attendance",
// //       path: "/teacher/attendance/mark",
// //       icon: ClipboardCheck,
// //     },
// //     { label: "Marks", path: "/teacher/marks", icon: FileText },
// //     { label: "Feedback", path: "/teacher/Feedback", icon: NotebookTabs },
// //     { label: "Tickets", path: "/teacher/Ticket", icon: Ticket },
// //     { label: "Notices", path: "/teacher/Notices", icon: NotebookPen },
// //             { label: "Profile", path: "/Profile", icon: UserCircle },

// //   ],
// //   student: [
// //     { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
// //     { label: "Timetable", path: "/student/timetable", icon: Calendar },
// //     { label: "Attendance", path: "/student/attendance", icon: ClipboardCheck },
// //     { label: "Marks", path: "/student/marks", icon: FileText },
// //     { label: "FeedBacks", path: "/student/FeedBack", icon: NotebookPen },
// //     { label: "Fees", path: "/student/fees", icon: CreditCard },
// //     { label: "Tickets", path: "/student/Ticket", icon: Ticket },
// //     { label: "Notices", path: "/student/Notices", icon: NotebookPen },
// //             { label: "Profile", path: "/Profile", icon: UserCircle },

// //   ],
// // };

// // const roleColors: Record<UserRole, string> = {
// //   admin: "bg-admin text-admin-foreground",
// //   staff: "bg-staff text-staff-foreground",
// //   teacher: "bg-teacher text-teacher-foreground",
// //   student: "bg-student text-student-foreground",
// // };

// // const roleBorderColors: Record<UserRole, string> = {
// //   admin: "border-admin/20",
// //   staff: "border-staff/20",
// //   teacher: "border-teacher/20",
// //   student: "border-student/20",
// // };

// // export function DashboardLayout({ children }: { children: React.ReactNode }) {
// //   const [profiles, setProfiles] = useState<any[]>([]);

// //   useEffect(() => {
// //     const stored = JSON.parse(localStorage.getItem("profiles") || "[]");
// //     setProfiles(stored);
// //   }, []);

// //   const [role, setRole] = useState(localStorage.getItem("role"));
// //   const [user, setUser] = useState({
// //     name: localStorage.getItem("name"),
// //   });

// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const [sidebarOpen, setSidebarOpen] = useState(false);

// //   if (!role) return null;

// //   const navItems = navigationConfig[role];

// //   const handleLogout = () => {
// //     let profiles = JSON.parse(localStorage.getItem("profiles") || "[]");
// //     const currentId = localStorage.getItem("_id");
// //     profiles = profiles.filter((p: any) => p._id !== currentId);
// //     localStorage.setItem("profiles", JSON.stringify(profiles));
// //     setProfiles(profiles);
// //     if (profiles.length > 0) {
// //       const lastProfile = profiles[profiles.length - 1];
// //       switchProfile(lastProfile);
// //       return;
// //     }
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("role");
// //     localStorage.removeItem("studentId");
// //     localStorage.removeItem("teacherId");
// //     localStorage.removeItem("schoolid");
// //     localStorage.removeItem("email");
// //     localStorage.removeItem("name");
// //     localStorage.removeItem("_id");
// //     localStorage.removeItem("profiles");

// //     navigate("/");
// //   };

// //   const handleAllLogout = () =>{
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("role");
// //     localStorage.removeItem("studentId");
// //     localStorage.removeItem("teacherId");
// //     localStorage.removeItem("schoolid");
// //     localStorage.removeItem("email");
// //     localStorage.removeItem("name");
// //     localStorage.removeItem("_id");
// //     localStorage.removeItem("profiles");

// //     navigate("/");
// //   }

// //   const switchProfile = (profile: any) => {
// //     localStorage.setItem("staffId", profile.staffId);
// //     localStorage.setItem("schoolid", profile.schoolid);
// //     localStorage.setItem("email", profile.email);
// //     localStorage.setItem("_id", profile._id);
// //     localStorage.setItem("token", profile.token);
// //     localStorage.setItem("role", profile.role);
// //     localStorage.setItem("name", profile.name);
// //     localStorage.setItem("studentId", profile.studentId || "");
// //     localStorage.setItem("teacherId", profile.teacherId || "");
// //     setRole(profile.role);
// //     setUser({ name: profile.name });
// //     navigate(rolePaths[profile.role]);
// //   };

// //   const addProfile = () => {
// //     navigate("/login"); // or your add user page
// //   };

// //   return (
// //     <div className={cn("min-h-screen  bg-background", `role-${role}`)}>
// //       {/* Mobile Header */}
// //       <header className="lg:hidden sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-card px-4">
// //         <Button
// //           variant="ghost"
// //           size="icon"
// //           onClick={() => setSidebarOpen(!sidebarOpen)}
// //         >
// //           {sidebarOpen ? (
// //             <X className="h-5 w-5" />
// //           ) : (
// //             <Menu className="h-5 w-5" />
// //           )}
// //         </Button>
// //         <div className="flex items-center gap-2">
// //           <div
// //             className={cn(
// //               "h-8 w-8 rounded-lg flex items-center justify-center",
// //               roleColors[role]
// //             )}
// //           >
// //             <GraduationCap className="h-5 w-5" />
// //           </div>
// //           <span className="font-heading font-semibold">EduManage</span>
// //         </div>
// //       </header>

// //       <div className="flex">
// //         {/* Sidebar */}
// //         <aside
// //           className={cn(
// //             "fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-card transition-transform duration-200 lg:relative lg:translate-x-0",
// //             sidebarOpen ? "translate-x-0" : "-translate-x-full"
// //           )}
// //         >
// //           <div className="flex h-full flex-col max-h-[100vh]">
// //             {/* Logo */}
// //             <div className="flex h-16 items-center gap-3 border-b px-6">
// //               <div
// //                 className={cn(
// //                   "h-9 w-9 rounded-lg flex items-center justify-center",
// //                   roleColors[role]
// //                 )}
// //               >
// //                 <GraduationCap className="h-5 w-5" />
// //               </div>
// //               <div>
// //                 <h1 className="font-heading font-bold text-lg">EduManage</h1>
// //                 <p className="text-xs text-muted-foreground capitalize">
// //                   {role} Portal
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Navigation */}
// //             <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
// //               {navItems.map((item) => {
// //                 const isActive = location.pathname === item.path;
// //                 return (
// //                   <Link
// //                     key={item.path}
// //                     to={item.path}
// //                     onClick={() => setSidebarOpen(false)}
// //                     className={cn(
// //                       "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
// //                       isActive
// //                         ? "bg-role-muted text-role-accent"
// //                         : "text-muted-foreground hover:bg-muted hover:text-foreground"
// //                     )}
// //                   >
// //                     <item.icon className="h-5 w-5" />
// //                     {item.label}
// //                   </Link>
// //                 );
// //               })}
// //             </nav>

// //             {/* User Section */}
// //             <div className={cn("border-t p-4", roleBorderColors[role])}>
// //               <DropdownMenu>
// //                 <DropdownMenuTrigger asChild>
// //                   <button className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors">
// //                     <Avatar className="h-9 w-9">
// //                       <AvatarFallback className={roleColors[role]}>
// //                         {user?.name?.charAt(0) || "U"}
// //                       </AvatarFallback>
// //                     </Avatar>
// //                     <div className="flex-1 text-left">
// //                       <p className="text-sm font-medium truncate">
// //                         {user?.name}
// //                       </p>
// //                       <p className="text-xs text-muted-foreground capitalize">
// //                         {role}
// //                       </p>
// //                     </div>
// //                   </button>
// //                 </DropdownMenuTrigger>
// //                 <DropdownMenuContent align="end" className="w-64">
// //                   <DropdownMenuLabel>My Account</DropdownMenuLabel>
// //                   <DropdownMenuSeparator />

// //                   {/* PROFILES SECTION */}
// //                   <DropdownMenuLabel className="text-xs text-muted-foreground">
// //                     Switch Profile
// //                   </DropdownMenuLabel>

// //                   {profiles?.length > 0 ? (
// //                     profiles.map((p: any, index: number) => {
// //                       const isActive = p.name === user?.name;
// //                       return (
// //                         <DropdownMenuItem
// //                           key={index}
// //                           onClick={() => switchProfile(p)}
// //                           className={cn(
// //                             "flex items-center gap-2 py-2 cursor-pointer",
// //                             isActive
// //                               ? "bg-primary/10 text-primary font-medium"
// //                               : ""
// //                           )}
// //                         >
// //                           <Avatar className="h-8 w-8">
// //                             <AvatarFallback>
// //                               {p?.name?.charAt(0) || "U"}
// //                             </AvatarFallback>
// //                           </Avatar>

// //                           <div className="flex-1">
// //                             <p className="text-sm truncate">{p?.name}</p>
// //                             <p className="text-xs text-muted-foreground capitalize">
// //                               {p?.role}
// //                             </p>
// //                           </div>
// //                         </DropdownMenuItem>
// //                       );
// //                     })
// //                   ) : (
// //                     <DropdownMenuItem disabled>
// //                       No profiles found
// //                     </DropdownMenuItem>
// //                   )}

// //                   {/* ADD PROFILE */}
// //                   <DropdownMenuItem
// //                     onClick={addProfile}
// //                     className="flex items-center gap-2 py-2 cursor-pointer"
// //                   >
// //                     <Avatar className="h-8 w-8">
// //                       <AvatarFallback>{"➕"}</AvatarFallback>
// //                     </Avatar>
// //                     <div className="flex-1">
// //                       <p className="text-sm truncate">
// //                         {"Add Another Profile"}
// //                       </p>
// //                     </div>{" "}
// //                   </DropdownMenuItem>

// //                   <DropdownMenuItem
// //                     onClick={handleAllLogout}
// //                     className="flex items-center gap-2 py-2 cursor-pointer"
// //                   >
// //                     <Avatar className="h-8 w-8">
// //                       <AvatarFallback>{"➖"}</AvatarFallback>
// //                     </Avatar>
// //                     <div className="flex-1">
// //                       <p className="text-sm truncate">
// //                         {"Logout All Profiles"}
// //                       </p>
// //                     </div>{" "}
// //                   </DropdownMenuItem>

// //                   <DropdownMenuSeparator />

// //                   {/* LOGOUT */}
// //                   <DropdownMenuItem
// //                     onClick={handleLogout}
// //                     className="text-destructive focus:text-destructive"
// //                   >
// //                     <LogOut className="mr-2 h-4 w-4" />
// //                     Logout
// //                   </DropdownMenuItem>

                  
// //                 </DropdownMenuContent>
// //               </DropdownMenu>
// //             </div>
// //           </div>
// //         </aside>

// //         {/* Overlay */}
// //         {sidebarOpen && (
// //           <div
// //             className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
// //             onClick={() => setSidebarOpen(false)}
// //           />
// //         )}

// //         {/* Main Content */}
// //         <main className="flex-1 min-h-screen lg:min-h-[calc(100vh)] ">
// //           <div className="p-6 lg:p-8 animate-fade-in">{children}</div>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }


// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   LayoutDashboard,
//   School,
//   Users,
//   UserCog,
//   GraduationCap,
//   Calendar,
//   ClipboardCheck,
//   FileText,
//   CreditCard,
//   BarChart3,
//   Settings,
//   LogOut,
//   Menu,
//   X,
//   BookOpen,
//   Clock,
//   Ticket,
//   NotebookPen,
//   NotebookTabs,
//   GitGraph,
//   UserCircle,
// } from "lucide-react";
// import { useEffect, useState } from "react";
// import type { UserRole } from "@/types";
// import { useAuth } from "@/contexts/AuthContext";

// interface NavItem {
//   label: string;
//   path: string;
//   icon: React.ElementType;
// }

// const navigationConfig: Record<UserRole, NavItem[]> = {
//   admin: [
//     { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
//     { label: "Schools", path: "/admin/schools", icon: School },
//     { label: "Office Staff", path: "/admin/office-staff", icon: UserCog },
//     { label: "Reports", path: "/admin/reports", icon: BarChart3 },
//     { label: "Settings", path: "/admin/settings", icon: Settings },
//   ],
//   staff: [
//     { label: "Dashboard", path: "/staff/dashboard", icon: LayoutDashboard },
//     { label: "Students", path: "/staff/students", icon: GraduationCap },
//     { label: "Teachers", path: "/staff/teachers", icon: Users },
//     { label: "Classes", path: "/staff/classes", icon: BookOpen },
//     { label: "Timetable", path: "/staff/timetable", icon: Calendar },
//     { label: "Attendance", path: "/staff/attendance", icon: ClipboardCheck },
//     { label: "Ranking", path: "/staff/ranking", icon: GitGraph },
//     { label: "Marks", path: "/staff/marks", icon: FileText },
//     { label: "Fees", path: "/staff/fees", icon: CreditCard },
//     { label: "Notices", path: "/staff/notices", icon: NotebookPen },
//     { label: "Reports", path: "/staff/reports", icon: BarChart3 },
//     { label: "Profile", path: "/profile", icon: UserCircle },
//   ],
//   teacher: [
//     { label: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
//     { label: "Schedule", path: "/teacher/schedule", icon: Clock },
//     {
//       label: "Mark Attendance",
//       path: "/teacher/attendance/mark",
//       icon: ClipboardCheck,
//     },
//     { label: "Marks", path: "/teacher/marks", icon: FileText },
//     { label: "Feedback", path: "/teacher/feedback", icon: NotebookTabs },
//     { label: "Tickets", path: "/teacher/ticket", icon: Ticket },
//     { label: "Notices", path: "/teacher/notices", icon: NotebookPen },
//     { label: "Profile", path: "/profile", icon: UserCircle },
//   ],
//   student: [
//     { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
//     { label: "Timetable", path: "/student/timetable", icon: Calendar },
//     { label: "Attendance", path: "/student/attendance", icon: ClipboardCheck },
//     { label: "Marks", path: "/student/marks", icon: FileText },
//     { label: "FeedBacks", path: "/student/feedback", icon: NotebookPen },
//     { label: "Fees", path: "/student/fees", icon: CreditCard },
//     { label: "Tickets", path: "/student/ticket", icon: Ticket },
//     { label: "Notices", path: "/student/notices", icon: NotebookPen },
//     { label: "Profile", path: "/profile", icon: UserCircle },
//   ],
// };

// const roleColors: Record<UserRole, string> = {
//   admin: "bg-admin text-admin-foreground",
//   staff: "bg-staff text-staff-foreground",
//   teacher: "bg-teacher text-teacher-foreground",
//   student: "bg-student text-student-foreground",
// };

// const roleBorderColors: Record<UserRole, string> = {
//   admin: "border-admin/20",
//   staff: "border-staff/20",
//   teacher: "border-teacher/20",
//   student: "border-student/20",
// };

// const rolePaths: Record<UserRole, string> = {
//   admin: "/admin/dashboard",
//   staff: "/staff/dashboard",
//   teacher: "/teacher/dashboard",
//   student: "/student/dashboard",
// };

// export function DashboardLayout({ children }: { children: React.ReactNode }) {
//   const { user, logout, login } = useAuth();
//   const [profiles, setProfiles] = useState<any[]>([]);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Load profiles from localStorage
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("profiles") || "[]");
//     setProfiles(stored);
//   }, []);

//   if (!user) return null;

//   const role = user.role;
//   const navItems = navigationConfig[role];

//   // Logout current profile and switch to last remaining profile if any
//   const handleLogout = () => {
//     let profiles = JSON.parse(localStorage.getItem("profiles") || "[]");
//     const currentId = user._id;
    
//     // Remove current profile from profiles array
//     profiles = profiles.filter((p: any) => p._id !== currentId);
//     localStorage.setItem("profiles", JSON.stringify(profiles));
//     setProfiles(profiles);

//     // If there are remaining profiles, switch to the last one
//     if (profiles.length > 0) {
//       const lastProfile = profiles[profiles.length - 1];
//       switchProfile(lastProfile);
//       return;
//     }

//     // No profiles left, complete logout
//     logout();
//     navigate("/");
//   };

//   // Logout all profiles
//   const handleAllLogout = () => {
//     localStorage.removeItem("profiles");
//     logout();
//     navigate("/");
//   };

//   // Switch to a different profile
//   const switchProfile = (profile: any) => {
//     const userData = {
//       _id: profile._id,
//       name: profile.name,
//       email: profile.email,
//       role: profile.role,
//       token: profile.token,
//       schoolid: profile.schoolid,
//       studentId: profile.studentId,
//       teacherId: profile.teacherId,
//       staffId: profile.staffId,
//     };

//     login(userData);
//     navigate(rolePaths[profile.role]);
//   };

//   // Navigate to login to add new profile
//   const addProfile = () => {
//     navigate("/login");
//   };

//   return (
//     <div className={cn("min-h-screen bg-background", `role-${role}`)}>
//       {/* Mobile Header */}
//       <header className="lg:hidden sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-card px-4">
//         <Button
//           variant="ghost"
//           size="icon"
//           onClick={() => setSidebarOpen(!sidebarOpen)}
//         >
//           {sidebarOpen ? (
//             <X className="h-5 w-5" />
//           ) : (
//             <Menu className="h-5 w-5" />
//           )}
//         </Button>
//         <div className="flex items-center gap-2">
//           <div
//             className={cn(
//               "h-8 w-8 rounded-lg flex items-center justify-center",
//               roleColors[role]
//             )}
//           >
//             <GraduationCap className="h-5 w-5" />
//           </div>
//           <span className="font-heading font-semibold">EduManage</span>
//         </div>
//       </header>

//       <div className="flex">
//         {/* Sidebar */}
//         <aside
//           className={cn(
//             "fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-card transition-transform duration-200 lg:relative lg:translate-x-0",
//             sidebarOpen ? "translate-x-0" : "-translate-x-full"
//           )}
//         >
//           <div className="flex h-full flex-col max-h-[100vh]">
//             {/* Logo */}
//             <div className="flex h-16 items-center gap-3 border-b px-6">
//               <div
//                 className={cn(
//                   "h-9 w-9 rounded-lg flex items-center justify-center",
//                   roleColors[role]
//                 )}
//               >
//                 <GraduationCap className="h-5 w-5" />
//               </div>
//               <div>
//                 <h1 className="font-heading font-bold text-lg">EduManage</h1>
//                 <p className="text-xs text-muted-foreground capitalize">
//                   {role} Portal
//                 </p>
//               </div>
//             </div>

//             {/* Navigation */}
//             <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
//               {navItems.map((item) => {
//                 const isActive = location.pathname === item.path;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     onClick={() => setSidebarOpen(false)}
//                     className={cn(
//                       "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
//                       isActive
//                         ? "bg-role-muted text-role-accent"
//                         : "text-muted-foreground hover:bg-muted hover:text-foreground"
//                     )}
//                   >
//                     <item.icon className="h-5 w-5" />
//                     {item.label}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* User Section */}
//             <div className={cn("border-t p-4", roleBorderColors[role])}>
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <button className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors">
//                     <Avatar className="h-9 w-9">
//                       <AvatarFallback className={roleColors[role]}>
//                         {user?.name?.charAt(0) || "U"}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div className="flex-1 text-left">
//                       <p className="text-sm font-medium truncate">
//                         {user?.name}
//                       </p>
//                       <p className="text-xs text-muted-foreground capitalize">
//                         {role}
//                       </p>
//                     </div>
//                   </button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-64">
//                   <DropdownMenuLabel>My Account</DropdownMenuLabel>
//                   <DropdownMenuSeparator />

//                   {/* PROFILES SECTION */}
//                   {profiles.length > 1 && (
//                     <>
//                       <DropdownMenuLabel className="text-xs text-muted-foreground">
//                         Switch Profile
//                       </DropdownMenuLabel>

//                       {profiles.map((p: any, index: number) => {
//                         const isActive = p._id === user._id;
//                         return (
//                           <DropdownMenuItem
//                             key={index}
//                             onClick={() => !isActive && switchProfile(p)}
//                             disabled={isActive}
//                             className={cn(
//                               "flex items-center gap-2 py-2 cursor-pointer",
//                               isActive
//                                 ? "bg-primary/10 text-primary font-medium"
//                                 : ""
//                             )}
//                           >
//                             <Avatar className="h-8 w-8">
//                               <AvatarFallback>
//                                 {p?.name?.charAt(0) || "U"}
//                               </AvatarFallback>
//                             </Avatar>

//                             <div className="flex-1">
//                               <p className="text-sm truncate">{p?.name}</p>
//                               <p className="text-xs text-muted-foreground capitalize">
//                                 {p?.role}
//                               </p>
//                             </div>
//                             {isActive && (
//                               <span className="text-xs text-primary">
//                                 Active
//                               </span>
//                             )}
//                           </DropdownMenuItem>
//                         );
//                       })}

//                       <DropdownMenuSeparator />
//                     </>
//                   )}

//                   {/* ADD PROFILE */}
//                   <DropdownMenuItem
//                     onClick={addProfile}
//                     className="flex items-center gap-2 py-2 cursor-pointer"
//                   >
//                     <Avatar className="h-8 w-8">
//                       <AvatarFallback>➕</AvatarFallback>
//                     </Avatar>
//                     <div className="flex-1">
//                       <p className="text-sm">Add Another Profile</p>
//                     </div>
//                   </DropdownMenuItem>

//                   {/* LOGOUT ALL */}
//                   {profiles.length > 1 && (
//                     <DropdownMenuItem
//                       onClick={handleAllLogout}
//                       className="flex items-center gap-2 py-2 cursor-pointer text-destructive focus:text-destructive"
//                     >
//                       <Avatar className="h-8 w-8">
//                         <AvatarFallback className="bg-destructive/10 text-destructive">
//                           ➖
//                         </AvatarFallback>
//                       </Avatar>
//                       <div className="flex-1">
//                         <p className="text-sm">Logout All Profiles</p>
//                       </div>
//                     </DropdownMenuItem>
//                   )}

//                   <DropdownMenuSeparator />

//                   {/* LOGOUT CURRENT */}
//                   <DropdownMenuItem
//                     onClick={handleLogout}
//                     className="text-destructive focus:text-destructive"
//                   >
//                     <LogOut className="mr-2 h-4 w-4" />
//                     {profiles.length > 1 ? "Logout This Profile" : "Logout"}
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </div>
//           </div>
//         </aside>

//         {/* Overlay */}
//         {sidebarOpen && (
//           <div
//             className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
//             onClick={() => setSidebarOpen(false)}
//           />
//         )}

//         {/* Main Content */}
//         <main className="flex-1 min-h-screen lg:min-h-[calc(100vh)]">
//           <div className="p-6 lg:p-8 animate-fade-in">{children}</div>
//         </main>
//       </div>
//     </div>
//   );
// }

import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutDashboard,
  School,
  Users,
  UserCog,
  GraduationCap,
  Calendar,
  ClipboardCheck,
  FileText,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  BookOpen,
  Clock,
  Ticket,
  NotebookPen,
  NotebookTabs,
  GitGraph,
  UserCircle,
  Calendar1Icon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { UserRole } from "@/types";
import { useAuth } from "@/contexts/AuthContext";

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
}

const navigationConfig: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Schools", path: "/admin/schools", icon: School },
    { label: "Office Staff", path: "/admin/office-staff", icon: UserCog },
    { label: "Reports", path: "/admin/reports", icon: BarChart3 },
    { label: "Settings", path: "/admin/settings", icon: Settings },
    { label: "Acadmic Year management", path: "/admin/AcadmicYear", icon: Calendar1Icon },
  ],
  staff: [
    { label: "Dashboard", path: "/staff/dashboard", icon: LayoutDashboard },
    { label: "Students", path: "/staff/students", icon: GraduationCap },
    { label: "Teachers", path: "/staff/teachers", icon: Users },
    { label: "Classes", path: "/staff/classes", icon: BookOpen },
    { label: "Timetable", path: "/staff/timetable", icon: Calendar },
    { label: "Student Attendance", path: "/staff/attendance", icon: ClipboardCheck },
    { label: "Teacher Attendance", path: "/staff/TeacherAttendance", icon: ClipboardCheck },
    { label: "Ranking", path: "/staff/ranking", icon: GitGraph },
    { label: "Marks", path: "/staff/marks", icon: FileText },
    { label: "Fees", path: "/staff/fees", icon: CreditCard },
    { label: "Notices", path: "/staff/notices", icon: NotebookPen },
    { label: "Reports", path: "/staff/reports", icon: BarChart3 },
    { label: "Profile", path: "/profile", icon: UserCircle },
    { label: "Acadmic Year management", path: "/staff/AcadmicYear", icon: Calendar1Icon },
  ],
  teacher: [
    { label: "Dashboard", path: "/teacher/dashboard", icon: LayoutDashboard },
    { label: "Schedule", path: "/teacher/schedule", icon: Clock },
    {
      label: "Mark Attendance",
      path: "/teacher/attendance/mark",
      icon: ClipboardCheck,
    },
    { label: "Add Marks", path: "/teacher/marks", icon: FileText },
    { label: "Feedback", path: "/teacher/feedback", icon: NotebookTabs },
    { label: "Tickets", path: "/teacher/ticket", icon: Ticket },
    { label: "Notices", path: "/teacher/notices", icon: NotebookPen },
    { label: "Profile", path: "/profile", icon: UserCircle },
  ],
  student: [
    { label: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
    { label: "Timetable", path: "/student/timetable", icon: Calendar },
    { label: "Attendance", path: "/student/attendance", icon: ClipboardCheck },
    { label: "Marks", path: "/student/marks", icon: FileText },
    { label: "FeedBacks", path: "/student/feedback", icon: NotebookPen },
    { label: "Fees", path: "/student/fees", icon: CreditCard },
    { label: "Tickets", path: "/student/ticket", icon: Ticket },
    { label: "Notices", path: "/student/notices", icon: NotebookPen },
    { label: "Profile", path: "/profile", icon: UserCircle },
  ],
};

const roleColors: Record<UserRole, string> = {
  admin: "bg-admin text-admin-foreground",
  staff: "bg-staff text-staff-foreground",
  teacher: "bg-teacher text-teacher-foreground",
  student: "bg-student text-student-foreground",
};

const roleBorderColors: Record<UserRole, string> = {
  admin: "border-admin/20",
  staff: "border-staff/20",
  teacher: "border-teacher/20",
  student: "border-student/20",
};

const rolePaths: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  staff: "/staff/dashboard",
  teacher: "/teacher/dashboard",
  student: "/student/dashboard",
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, login } = useAuth();
  const [profiles, setProfiles] = useState<any[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 🔥 Prevent double taps on logout/switch actions
  const [actionLoading, setActionLoading] = useState(false);

  // Small helper for truncating heavy text (string(0,10) + "...")
  const shortText = (text: any, limit = 10) => {
    const safe = String(text ?? "");
    return safe.length > limit ? safe.substring(0, limit) + "..." : safe;
  };

  // Load profiles from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("profiles") || "[]");
    setProfiles(stored);
  }, []);

  // Auto close sidebar on route change (better UX on mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  if (!user) return null;

  const role = user.role;
  const navItems = navigationConfig[role];

  // For small performance improvement (not changing logic)
  const currentUserInitial = useMemo(() => {
    return user?.name?.charAt(0) || "U";
  }, [user?.name]);

  // Logout current profile and switch to last remaining profile if any
  const handleLogout = async () => {
    if (actionLoading) return;
    setActionLoading(true);

    try {
      let profiles = JSON.parse(localStorage.getItem("profiles") || "[]");
      const currentId = user._id;

      // Remove current profile from profiles array
      profiles = profiles.filter((p: any) => p._id !== currentId);
      localStorage.setItem("profiles", JSON.stringify(profiles));
      setProfiles(profiles);

      // If there are remaining profiles, switch to the last one
      if (profiles.length > 0) {
        const lastProfile = profiles[profiles.length - 1];
        switchProfile(lastProfile);
        return;
      }

      // No profiles left, complete logout
      logout();
      navigate("/");
    } finally {
      setActionLoading(false);
    }
  };

  // Logout all profiles
  const handleAllLogout = async () => {
    if (actionLoading) return;
    setActionLoading(true);

    try {
      localStorage.removeItem("profiles");
      logout();
      navigate("/");
    } finally {
      setActionLoading(false);
    }
  };

  // Switch to a different profile
  const switchProfile = (profile: any) => {
    if (actionLoading) return;

    const userData = {
      _id: profile._id,
      name: profile.name,
      email: profile.email,
      role: profile.role,
      token: profile.token,
      schoolid: profile.schoolid,
      studentId: profile.studentId,
      teacherId: profile.teacherId,
      staffId: profile.staffId,
    };

    login(userData);
    navigate(rolePaths[profile.role]);
  };

  // Navigate to login to add new profile
  const addProfile = () => {
    if (actionLoading) return;
    navigate("/loginAnother");
  };

  return (
    <div className={cn("min-h-screen bg-background", `role-${role}`)}>
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-card px-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          disabled={actionLoading}
        >
          {sidebarOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>

        <div className="flex items-center gap-2 min-w-0">
          <div
            className={cn(
              "h-8 w-8 rounded-lg flex items-center justify-center shrink-0",
              roleColors[role]
            )}
          >
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-heading font-semibold truncate">EduManage</span>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-card transition-transform duration-200 lg:relative lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-full flex-col max-h-[100vh]">
            {/* Logo */}
            <div className="flex h-16 items-center gap-3 border-b px-6">
              <div
                className={cn(
                  "h-9 w-9 rounded-lg flex items-center justify-center shrink-0",
                  roleColors[role]
                )}
              >
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h1 className="font-heading font-bold text-lg truncate">
                  EduManage
                </h1>
                <p className="text-xs text-muted-foreground capitalize truncate">
                  {role} Portal
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-role-muted text-role-accent"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Section */}
            <div className={cn("border-t p-4", roleBorderColors[role])}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors",
                      actionLoading ? "opacity-70 cursor-not-allowed" : ""
                    )}
                    disabled={actionLoading}
                  >
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className={roleColors[role]}>
                        {currentUserInitial}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 text-left min-w-0">
                      <p className="text-sm font-medium truncate">
                        {shortText(user?.name, 18)}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize truncate">
                        {shortText(role, 12)}
                      </p>
                    </div>
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  {/* PROFILES SECTION */}
                  {profiles.length > 1 && (
                    <>
                      <DropdownMenuLabel className="text-xs text-muted-foreground">
                        Switch Profile
                      </DropdownMenuLabel>

                      {profiles.map((p: any, index: number) => {
                        const isActive = p._id === user._id;

                        return (
                          <DropdownMenuItem
                            key={index}
                            onClick={() => !isActive && switchProfile(p)}
                            disabled={isActive || actionLoading}
                            className={cn(
                              "flex items-center gap-2 py-2 cursor-pointer",
                              isActive
                                ? "bg-primary/10 text-primary font-medium"
                                : ""
                            )}
                          >
                            <Avatar className="h-8 w-8 shrink-0">
                              <AvatarFallback>
                                {p?.name?.charAt(0) || "U"}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                              <p className="text-sm truncate">
                                {shortText(p?.name, 16)}
                              </p>
                              <p className="text-xs text-muted-foreground capitalize truncate">
                                {shortText(p?.role, 12)}
                              </p>
                            </div>

                            {isActive && (
                              <span className="text-xs text-primary">
                                Active
                              </span>
                            )}
                          </DropdownMenuItem>
                        );
                      })}

                      <DropdownMenuSeparator />
                    </>
                  )}

                  {/* ADD PROFILE */}
                  <DropdownMenuItem
                    onClick={addProfile}
                    disabled={actionLoading}
                    className="flex items-center gap-2 py-2 cursor-pointer"
                  >
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback>➕</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">Add Another Profile</p>
                    </div>
                  </DropdownMenuItem>

                  {/* LOGOUT ALL */}
                  {profiles.length > 1 && (
                    <DropdownMenuItem
                      onClick={handleAllLogout}
                      disabled={actionLoading}
                      className="flex items-center gap-2 py-2 cursor-pointer text-destructive focus:text-destructive"
                    >
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className="bg-destructive/10 text-destructive">
                          ➖
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">Logout All Profiles</p>
                      </div>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator />

                  {/* LOGOUT CURRENT */}
                  <DropdownMenuItem
                    onClick={handleLogout}
                    disabled={actionLoading}
                    className="text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {actionLoading
                      ? "Processing..."
                      : profiles.length > 1
                      ? "Logout This Profile"
                      : "Logout"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-h-screen lg:min-h-[calc(100vh)]">
          <div className="p-4 sm:p-6 lg:p-8 animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
