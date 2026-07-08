// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { DashboardLayout } from "@/layouts/DashboardLayout";

// import LoginPage from "@/pages/LoginPage";
// import AdminDashboard from "@/pages/admin/AdminDashboard";
// import AdminSchools from "@/pages/admin/AdminSchools";
// import AdminOfficeStaff from "@/pages/admin/AdminOfficeStaff";
// import AdminReports from "@/pages/admin/AdminReports";
// import AdminSettings from "@/pages/admin/AdminSettings";

// import StaffDashboard from "@/pages/staff/StaffDashboard";
// import StaffStudents from "@/pages/staff/StaffStudents";
// import StaffTeachers from "@/pages/staff/StaffTeachers";
// import StaffClasses from "@/pages/staff/StaffClasses";
// import StaffTimetable from "@/pages/staff/StaffTimetable";
// import StaffAttendance from "@/pages/staff/StaffAttendance";
// import StaffMarks from "@/pages/staff/StaffMarks";
// import StaffFees from "@/pages/staff/StaffFees";
// import StaffReports from "@/pages/staff/StaffReports";

// import TeacherDashboard from "@/pages/teacher/TeacherDashboard";
// import TeacherSchedule from "@/pages/teacher/TeacherSchedule";
// import TeacherMarkAttendance from "@/pages/teacher/TeacherMarkAttendance";

// import StudentDashboard from "@/pages/student/StudentDashboard";
// import StudentTimetable from "@/pages/student/StudentTimetable";
// import StudentAttendance from "@/pages/student/StudentAttendance";
// import StudentMarks from "@/pages/student/StudentMarks";
// import StudentFees from "@/pages/student/StudentFees";

// import NotFound from "@/pages/NotFound";
// import TeacherTicket from "./pages/teacher/TeacherTicket";
// import StudenTicket from "./pages/student/StudentTicket";
// import LandingPage from "./pages/LandingPage";
// import { StaffNoticePage } from "./pages/staff/StaffNotice";
// import { TeacherNoticePage } from "./pages/teacher/TeacherNotice";
// import { StudentNoticePage } from "./pages/student/StudentNotice";
// import TeacherFeedback from "./pages/teacher/TeacherFeedback";
// import ClassRankingPage from "./pages/staff/StaffClassesPage";
// import FeedbackTimeline from "./pages/student/FeedBackTimeLine";
// import ProfilePage from "./pages/ProfilePage";

// const queryClient = new QueryClient();

// function AppRoutes() {
//   return (
//     <Routes>

//       {/* Public Login */}
//       <Route path="/login" element={<LoginPage />} />

//       {/* Default */}
//       <Route path="/" element={<LandingPage />} />

//        <Route
//         path="/Profile"
//         element={
//           <DashboardLayout>
//             <ProfilePage />
//           </DashboardLayout>
//         }
//       />

//       {/* -------- Admin -------- */}
//       <Route
//         path="/admin/dashboard"
//         element={
//           <DashboardLayout>
//             <AdminDashboard />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/admin/schools"
//         element={
//           <DashboardLayout>
//             <AdminSchools />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/admin/office-staff"
//         element={
//           <DashboardLayout>
//             <AdminOfficeStaff />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/admin/reports"
//         element={
//           <DashboardLayout>
//             <AdminReports />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/admin/settings"
//         element={
//           <DashboardLayout>
//             <AdminSettings />
//           </DashboardLayout>
//         }
//       />

//       {/* -------- Staff -------- */}
//       <Route
//         path="/staff/dashboard"
//         element={
//           <DashboardLayout>
//             <StaffDashboard />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/students"
//         element={
//           <DashboardLayout>
//             <StaffStudents />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/teachers"
//         element={
//           <DashboardLayout>
//             <StaffTeachers />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/classes"
//         element={
//           <DashboardLayout>
//             <StaffClasses />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/timetable"
//         element={
//           <DashboardLayout>
//             <StaffTimetable />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/attendance"
//         element={
//           <DashboardLayout>
//             <StaffAttendance />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/marks"
//         element={
//           <DashboardLayout>
//             <StaffMarks />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/fees"
//         element={
//           <DashboardLayout>
//             <StaffFees />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/reports"
//         element={
//           <DashboardLayout>
//             <StaffReports />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/Notices"
//         element={
//           <DashboardLayout>
//             <StaffNoticePage />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/staff/ranking"
//         element={
//           <DashboardLayout>
//             <ClassRankingPage />
//           </DashboardLayout>
//         }
//       />

//       {/* -------- Teacher -------- */}
//       <Route
//         path="/teacher/dashboard"
//         element={
//           <DashboardLayout>
//             <TeacherDashboard />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/teacher/schedule"
//         element={
//           <DashboardLayout>
//             <TeacherSchedule />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/teacher/attendance/mark"
//         element={
//           <DashboardLayout>
//             <TeacherMarkAttendance />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/teacher/Ticket"
//         element={
//           <DashboardLayout>
//             <TeacherTicket />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/teacher/Notices"
//         element={
//           <DashboardLayout>
//             <TeacherNoticePage />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/teacher/Feedback"
//         element={
//           <DashboardLayout>
//             <TeacherFeedback />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/teacher/marks"
//         element={
//           <DashboardLayout>
//             <StaffMarks />
//           </DashboardLayout>
//         }
//       />

//       {/* -------- Student -------- */}
//       <Route
//         path="/student/dashboard"
//         element={
//           <DashboardLayout>
//             <StudentDashboard />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/student/timetable"
//         element={
//           <DashboardLayout>
//             <StudentTimetable />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/student/attendance"
//         element={
//           <DashboardLayout>
//             <StudentAttendance />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/student/marks"
//         element={
//           <DashboardLayout>
//             <StudentMarks />
//           </DashboardLayout>
//         }
//       />
//       <Route
//         path="/student/fees"
//         element={
//           <DashboardLayout>
//             <StudentFees />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/student/Ticket"
//         element={
//           <DashboardLayout>
//             <StudenTicket />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/student/Notices"
//         element={
//           <DashboardLayout>
//             <StudentNoticePage />
//           </DashboardLayout>
//         }
//       />

//       <Route
//         path="/student/FeedBack"
//         element={
//           <DashboardLayout>
//             <FeedbackTimeline />
//           </DashboardLayout>
//         }
//       />

//       {/* 404 */}
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//           <AppRoutes />
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "./Routes/ProtectedRoute";

import LoginPage from "@/pages/LoginPage";
import LoginPage2 from "@/pages/LoginAnother";

import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminSchools from "@/pages/admin/AdminSchools";
import AdminOfficeStaff from "@/pages/admin/AdminOfficeStaff";
import AdminReports from "@/pages/admin/AdminReports";
import AdminSettings from "@/pages/admin/AdminSettings";

import StaffDashboard from "@/pages/staff/StaffDashboard";
import StaffStudents from "@/pages/staff/StaffStudents";
import StaffTeachers from "@/pages/staff/StaffTeachers";
import StaffClasses from "@/pages/staff/StaffClasses";
import StaffTimetable from "@/pages/staff/StaffTimetable";
import StaffAttendance from "@/pages/staff/StaffAttendance";
import StaffMarks from "@/pages/staff/StaffMarks";
import StaffFees from "@/pages/staff/StaffFees";
import StaffReports from "@/pages/staff/StaffReports";

import TeacherDashboard from "@/pages/teacher/TeacherDashboard";
import TeacherSchedule from "@/pages/teacher/TeacherSchedule";
import TeacherMarkAttendance from "@/pages/teacher/TeacherMarkAttendance";

import StudentDashboard from "@/pages/student/StudentDashboard";
import StudentTimetable from "@/pages/student/StudentTimetable";
import StudentAttendance from "@/pages/student/StudentAttendance";
import StudentMarks from "@/pages/student/StudentMarks";
import StudentFees from "@/pages/student/StudentFees";

import NotFound from "@/pages/NotFound";
import TeacherTicket from "./pages/teacher/TeacherTicket";
import StudenTicket from "./pages/student/StudentTicket";
import LandingPage from "./pages/LandingPage";
import { StaffNoticePage } from "./pages/staff/StaffNotice";
import { TeacherNoticePage } from "./pages/teacher/TeacherNotice";
import { StudentNoticePage } from "./pages/student/StudentNotice";
import TeacherFeedback from "./pages/teacher/TeacherFeedback";
import ClassRankingPage from "./pages/staff/StaffClassesPage";
import FeedbackTimeline from "./pages/student/FeedBackTimeLine";
import ProfilePage from "./pages/ProfilePage";
import StaffTeacherAttendance from "./pages/staff/StaffTeacherAttendance";
import AdminAcademicYears from "./pages/AcademicYearSettings";

const queryClient = new QueryClient();

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
            <Route path="/loginAnother" element={<LoginPage2 />} />

      <Route path="/" element={<LandingPage />} />

      {/* Profile - Accessible to all authenticated users */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <ProfilePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* -------- Admin Routes -------- */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/schools"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminSchools />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/office-staff"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminOfficeStaff />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminReports />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminSettings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/AcadmicYear"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <DashboardLayout>
              <AdminAcademicYears />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* -------- Staff Routes -------- */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/students"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffStudents />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/teachers"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffTeachers />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/classes"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffClasses />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/timetable"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffTimetable />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/attendance"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffAttendance />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/TeacherAttendance"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffTeacherAttendance />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/marks"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffMarks />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/fees"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffFees />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/reports"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffReports />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/notices"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <StaffNoticePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/ranking"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <ClassRankingPage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/AcadmicYear"
        element={
          <ProtectedRoute allowedRoles={["staff"]}>
            <DashboardLayout>
              <AdminAcademicYears />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* -------- Teacher Routes -------- */}
      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/schedule"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherSchedule />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/attendance/mark"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherMarkAttendance />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/ticket"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherTicket />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/notices"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherNoticePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/feedback"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <TeacherFeedback />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/marks"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <DashboardLayout>
              <StaffMarks />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      

      {/* -------- Student Routes -------- */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/timetable"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentTimetable />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/attendance"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentAttendance />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/marks"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentMarks />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/fees"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentFees />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/ticket"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudenTicket />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/notices"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <StudentNoticePage />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/feedback"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <DashboardLayout>
              <FeedbackTimeline />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;