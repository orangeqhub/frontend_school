// // // // import { useEffect, useState } from "react";
// // // // import axios from "axios";
// // // // import api from "@/api/api";

// // // // interface ClassItem {
// // // //   className: string;
// // // //   _id: string;
// // // //   name: string;
// // // //   section?: string;
// // // // }

// // // // interface StudentRank {
// // // //   studentId: string;
// // // //   name: string;
// // // //   rollNumber: string;
// // // //   avgPercent: number;
// // // //   happyPercent: number;
// // // // }



// // // // export default function ClassRankingPage() {
// // // //   const [classes, setClasses] = useState<ClassItem[]>([]);
// // // //   const [loadingClasses, setLoadingClasses] = useState(true);
// // // //   const schoolId = localStorage.getItem("schoolid")

// // // //   const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

// // // //   const [students, setStudents] = useState<StudentRank[]>([]);
// // // //   const [loadingStudents, setLoadingStudents] = useState(false);

// // // //   // ---------- FETCH CLASSES ----------
// // // //   useEffect(() => {
// // // //     const fetchClasses = async () => {
// // // //       try {
// // // //         const res = await api.get(`/classes/BySchool/${schoolId}`);
// // // //         setClasses(res.data.classes || res.data || []);
// // // //       } catch (error) {
// // // //         console.error("Error fetching classes", error);
// // // //       } finally {
// // // //         setLoadingClasses(false);
// // // //       }
// // // //     };

// // // //     fetchClasses();
// // // //   }, [schoolId]);

// // // //   // ---------- FETCH RANKED STUDENTS ----------
// // // //   const loadRanking = async (classItem: ClassItem) => {
// // // //     setSelectedClass(classItem);
// // // //     setLoadingStudents(true);

// // // //     try {
// // // //       const res = await api.get(
// // // //         `/dashboard/rank/class/${classItem._id}`
// // // //       );

// // // //       setStudents(res.data.students || []);
// // // //     } catch (error) {
// // // //       console.error("Error fetching ranking", error);
// // // //     } finally {
// // // //       setLoadingStudents(false);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-white text-gray-900">
// // // //       <div className="max-w-6xl mx-auto px-6 py-10">

// // // //         <h1 className="text-3xl font-bold mb-6">
// // // //           Class Rankings
// // // //         </h1>

// // // //         {/* ---------- CLASSES LIST ---------- */}
// // // //         <div className="mb-10">
// // // //           <h2 className="text-xl font-semibold mb-3">
// // // //             Select a Class
// // // //           </h2>

// // // //           {loadingClasses ? (
// // // //             <p className="text-gray-500">Loading classes...</p>
// // // //           ) : classes.length === 0 ? (
// // // //             <p className="text-gray-500">No classes found.</p>
// // // //           ) : (
// // // //             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // // //               {classes.map((cls) => (
// // // //                 <div
// // // //                   key={cls._id}
// // // //                   onClick={() => loadRanking(cls)}
// // // //                   className={`border rounded-xl bg-white shadow-sm p-5 cursor-pointer transition hover:shadow-md 
// // // //                     ${selectedClass?._id === cls._id ? "border-blue-500" : ""}
// // // //                   `}
// // // //                 >
// // // //                   <p className="font-semibold text-lg">{cls.className}</p>
// // // //                   {cls.section && (
// // // //                     <p className="text-gray-600">
// // // //                       Section: {cls.section}
// // // //                     </p>
// // // //                   )}
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           )}
// // // //         </div>

// // // //         {/* ---------- RANK TABLE ---------- */}
// // // //         {selectedClass && (
// // // //           <div>
// // // //             <h2 className="text-2xl font-semibold mb-4">
// // // //               Ranking — {selectedClass.name}
// // // //             </h2>

// // // //             {loadingStudents ? (
// // // //               <p className="text-gray-500">Loading ranking...</p>
// // // //             ) : students.length === 0 ? (
// // // //               <p className="text-gray-500">No student data found.</p>
// // // //             ) : (
// // // //               <div className="overflow-x-auto border rounded-xl bg-white shadow-sm">
// // // //                 <table className="min-w-full text-left">
// // // //                   <thead className="border-b bg-gray-50">
// // // //                     <tr>
// // // //                       <th className="px-4 py-3">Rank</th>
// // // //                       <th className="px-4 py-3">Name</th>
// // // //                       <th className="px-4 py-3">Roll No</th>
// // // //                       <th className="px-4 py-3">Avg %</th>
// // // //                       <th className="px-4 py-3">% Happy</th>
// // // //                     </tr>
// // // //                   </thead>

// // // //                   <tbody>
// // // //                     {students.map((stu, index) => (
// // // //                       <tr key={stu.studentId} className="border-b">
// // // //                         <td className="px-4 py-3 font-semibold">
// // // //                           #{index + 1}
// // // //                         </td>
// // // //                         <td className="px-4 py-3">{stu.name}</td>
// // // //                         <td className="px-4 py-3">{stu.rollNumber}</td>
// // // //                         <td className="px-4 py-3">
// // // //                           {stu.avgPercent}%
// // // //                         </td>
// // // //                         <td className="px-4 py-3">
// // // //                           {stu.happyPercent}%
// // // //                         </td>
// // // //                       </tr>
// // // //                     ))}
// // // //                   </tbody>
// // // //                 </table>
// // // //               </div>
// // // //             )}
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import api from "@/api/api";
// // // import { useEffect, useState } from "react";

// // // interface ClassItem {
// // //   className: string;
// // //   _id: string;
// // //   name: string;
// // //   section?: string;
// // // }

// // // interface StudentRank {
// // //   studentId: string;
// // //   name: string;
// // //   rollNumber: string;
// // //   avgPercent: number;
// // //   happyPercent: number;
// // // }

// // // export default function ClassRankingPage() {
// // //   const [classes, setClasses] = useState<ClassItem[]>([]);
// // //   const [loadingClasses, setLoadingClasses] = useState(true);
// // //   const schoolId = localStorage.getItem("schoolid");

// // //   const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

// // //   const [students, setStudents] = useState<StudentRank[]>([]);
// // //   const [loadingStudents, setLoadingStudents] = useState(false);

// // //   // ---------- FETCH CLASSES ----------
// // //   useEffect(() => {
// // //     const fetchClasses = async () => {
// // //       try {
// // //         const res = await api.get(`/classes/BySchool/${schoolId}`);
// // //         const data = await res.data;
// // //         setClasses(data.classes || data || []);
// // //       } catch (error) {
// // //         console.error("Error fetching classes", error);
// // //       } finally {
// // //         setLoadingClasses(false);
// // //       }
// // //     };

// // //     fetchClasses();
// // //   }, [schoolId]);

// // //   // ---------- FETCH RANKED STUDENTS ----------
// // //   const loadRanking = async (classItem: ClassItem) => {
// // //     setSelectedClass(classItem);
// // //     setLoadingStudents(true);

// // //     try {
// // //       const res = await api.get(`/dashboard/rank/class/${classItem._id}`);
// // //       const data = await res.data;
// // //       setStudents(data.students || []);
// // //     } catch (error) {
// // //       console.error("Error fetching ranking", error);
// // //     } finally {
// // //       setLoadingStudents(false);
// // //     }
// // //   };

// // //   const getRankColor = (index: number) => {
// // //     if (index === 0) return "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white";
// // //     if (index === 1) return "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-900";
// // //     if (index === 2) return "bg-gradient-to-r from-orange-400 to-orange-500 text-white";
// // //     return "bg-gray-100 text-gray-700";
// // //   };

// // //   const getRankBadge = (index: number) => {
// // //     if (index === 0) return "🏆";
// // //     if (index === 1) return "🥈";
// // //     if (index === 2) return "🥉";
// // //     return `#${index + 1}`;
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
// // //         {/* Header */}
// // //         <div className="mb-10">
// // //           <div className="flex items-center gap-3 mb-2">
// // //             <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
// // //             <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
// // //               Class Rankings
// // //             </h1>
// // //           </div>
// // //           <p className="text-gray-600 ml-7">View and compare student performance across classes</p>
// // //         </div>

// // //         {/* ---------- CLASSES GRID ---------- */}
// // //         <div className="mb-12">
// // //           <h2 className="text-xl font-semibold mb-5 text-gray-800 flex items-center gap-2">
// // //             <span className="text-2xl">📚</span>
// // //             Select a Class
// // //           </h2>

// // //           {loadingClasses ? (
// // //             <div className="flex items-center justify-center py-12">
// // //               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
// // //             </div>
// // //           ) : classes.length === 0 ? (
// // //             <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
// // //               <p className="text-gray-500">No classes found.</p>
// // //             </div>
// // //           ) : (
// // //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
// // //               {classes.map((cls) => (
// // //                 <div
// // //                   key={cls._id}
// // //                   onClick={() => loadRanking(cls)}
// // //                   className={`group relative bg-white rounded-2xl shadow-sm border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1
// // //                     ${
// // //                       selectedClass?._id === cls._id
// // //                         ? "border-blue-500 shadow-lg shadow-blue-100"
// // //                         : "border-gray-200 hover:border-blue-300"
// // //                     }
// // //                   `}
// // //                 >
// // //                   {selectedClass?._id === cls._id && (
// // //                     <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold shadow-lg">
// // //                       ✓
// // //                     </div>
// // //                   )}
// // //                   <div className="flex items-start justify-between mb-2">
// // //                     <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
// // //                       🎓
// // //                     </div>
// // //                   </div>
// // //                   <h3 className="font-bold text-lg text-gray-900 mb-1">
// // //                     {cls.className}
// // //                   </h3>
// // //                   {cls.section && (
// // //                     <p className="text-sm text-gray-600">
// // //                       Section {cls.section}
// // //                     </p>
// // //                   )}
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* ---------- RANK TABLE ---------- */}
// // //         {selectedClass && (
// // //           <div className="animate-in fade-in duration-500">
// // //             <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
// // //               <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-5">
// // //                 <h2 className="text-2xl font-bold text-white flex items-center gap-3">
// // //                   <span className="text-3xl">🏆</span>
// // //                   Rankings — {selectedClass.name}
// // //                 </h2>
// // //                 <p className="text-blue-100 mt-1">Top performers in this class</p>
// // //               </div>

// // //               {loadingStudents ? (
// // //                 <div className="flex items-center justify-center py-16">
// // //                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
// // //                 </div>
// // //               ) : students.length === 0 ? (
// // //                 <div className="p-8 text-center">
// // //                   <div className="text-6xl mb-4">📊</div>
// // //                   <p className="text-gray-500 text-lg">No student data available yet.</p>
// // //                 </div>
// // //               ) : (
// // //                 <div className="overflow-x-auto">
// // //                   <table className="min-w-full">
// // //                     <thead className="bg-gray-50 border-b-2 border-gray-200">
// // //                       <tr>
// // //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// // //                           Rank
// // //                         </th>
// // //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// // //                           Student Name
// // //                         </th>
// // //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// // //                           Roll No
// // //                         </th>
// // //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// // //                           Average %
// // //                         </th>
// // //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// // //                           Happiness %
// // //                         </th>
// // //                       </tr>
// // //                     </thead>

// // //                     <tbody className="divide-y divide-gray-200">
// // //                       {students.map((stu, index) => (
// // //                         <tr
// // //                           key={stu.studentId}
// // //                           className="hover:bg-blue-50 transition-colors duration-150"
// // //                         >
// // //                           <td className="px-6 py-4 whitespace-nowrap">
// // //                             <div
// // //                               className={`inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-lg ${getRankColor(
// // //                                 index
// // //                               )} shadow-sm`}
// // //                             >
// // //                               {getRankBadge(index)}
// // //                             </div>
// // //                           </td>
// // //                           <td className="px-6 py-4 whitespace-nowrap">
// // //                             <div className="flex items-center">
// // //                               <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-semibold mr-3">
// // //                                 {stu.name.charAt(0).toUpperCase()}
// // //                               </div>
// // //                               <span className="font-medium text-gray-900">
// // //                                 {stu.name}
// // //                               </span>
// // //                             </div>
// // //                           </td>
// // //                           <td className="px-6 py-4 whitespace-nowrap text-gray-700">
// // //                             <span className="font-mono bg-gray-100 px-3 py-1 rounded-lg">
// // //                               {stu.rollNumber}
// // //                             </span>
// // //                           </td>
// // //                           <td className="px-6 py-4 whitespace-nowrap">
// // //                             <div className="flex items-center gap-2">
// // //                               <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
// // //                                 <div
// // //                                   className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
// // //                                   style={{ width: `${stu.avgPercent}%` }}
// // //                                 ></div>
// // //                               </div>
// // //                               <span className="font-semibold text-gray-900 min-w-[50px]">
// // //                                 {stu.avgPercent}%
// // //                               </span>
// // //                             </div>
// // //                           </td>
// // //                           <td className="px-6 py-4 whitespace-nowrap">
// // //                             <div className="flex items-center gap-2">
// // //                               <span className="text-xl">😊</span>
// // //                               <span className="font-semibold text-yellow-600">
// // //                                 {stu.happyPercent}%
// // //                               </span>
// // //                             </div>
// // //                           </td>
// // //                         </tr>
// // //                       ))}
// // //                     </tbody>
// // //                   </table>
// // //                 </div>
// // //               )}
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import api from "@/api/api";
// // import { useEffect, useState } from "react";

// // interface ClassItem {
// //   className: string;
// //   _id: string;
// //   name: string;
// //   section?: string;
// // }

// // interface StudentRank {
// //   studentId: string;
// //   name: string;
// //   rollNumber: string;
// //   avgPercent: number;
// //   happyPercent: number;
// // }

// // export default function ClassRankingPage() {
// //   const [classes, setClasses] = useState<ClassItem[]>([]);
// //   const [loadingClasses, setLoadingClasses] = useState(true);
// //   const schoolId = localStorage.getItem("schoolid");

// //   const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

// //   const [students, setStudents] = useState<StudentRank[]>([]);
// //   const [loadingStudents, setLoadingStudents] = useState(false);

// //   // ---------- FETCH CLASSES ----------
// //   useEffect(() => {
// //     const fetchClasses = async () => {
// //       try {
// //         const res = await api.get(`/classes/BySchool/${schoolId}`);
// //         const data = await res.data;
// //         setClasses(data.classes || data || []);
// //       } catch (error) {
// //         console.error("Error fetching classes", error);
// //       } finally {
// //         setLoadingClasses(false);
// //       }
// //     };

// //     fetchClasses();
// //   }, [schoolId]);

// //   // ---------- FETCH RANKED STUDENTS ----------
// //   const loadRanking = async (classItem: ClassItem) => {
// //     setSelectedClass(classItem);
// //     setLoadingStudents(true);

// //     try {
// //       const res = await api.get(`/dashboard/rank/class/${classItem._id}`);
// //       const data = await res.data;
// //       setStudents(data.students || []);
// //     } catch (error) {
// //       console.error("Error fetching ranking", error);
// //     } finally {
// //       setLoadingStudents(false);
// //     }
// //   };

// //   const getRankColor = (index: number) => {
// //     if (index === 0) return "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white";
// //     if (index === 1) return "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-900";
// //     if (index === 2) return "bg-gradient-to-r from-orange-400 to-orange-500 text-white";
// //     return "bg-gray-100 text-gray-700";
// //   };

// //   const getRankBadge = (index: number) => {
// //     if (index === 0) return "🏆";
// //     if (index === 1) return "🥈";
// //     if (index === 2) return "🥉";
// //     return `#${index + 1}`;
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        
// //         {/* Header */}
// //         <div className="mb-10">
// //           <div className="flex items-center gap-3 mb-2">
// //             <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
// //             <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
// //               Class Rankings
// //             </h1>
// //           </div>
// //           <p className="text-gray-600 ml-7">View and compare student performance across classes</p>
// //         </div>

// //         {/* ---------- CLASSES GRID ---------- */}
// //         <div className="mb-12">
// //           <h2 className="text-xl font-semibold mb-5 text-gray-800 flex items-center gap-2">
// //             <span className="text-2xl">📚</span>
// //             Select a Class
// //           </h2>

// //           {loadingClasses ? (
// //             <div className="flex items-center justify-center py-12">
// //               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
// //             </div>
// //           ) : classes.length === 0 ? (
// //             <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
// //               <p className="text-gray-500">No classes found.</p>
// //             </div>
// //           ) : (
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
// //               {classes.map((cls) => (
// //                 <div
// //                   key={cls._id}
// //                   onClick={() => loadRanking(cls)}
// //                   className={`group relative bg-white rounded-2xl shadow-sm border-2 p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1
// //                     ${
// //                       selectedClass?._id === cls._id
// //                         ? "border-blue-500 shadow-lg shadow-blue-100"
// //                         : "border-gray-200 hover:border-blue-300"
// //                     }
// //                   `}
// //                 >
// //                   {selectedClass?._id === cls._id && (
// //                     <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold shadow-lg">
// //                       ✓
// //                     </div>
// //                   )}
// //                   <div className="flex items-start justify-between mb-2">
// //                     <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
// //                       🎓
// //                     </div>
// //                   </div>
// //                   <h3 className="font-bold text-lg text-gray-900 mb-1">
// //                     {cls.className}
// //                   </h3>
// //                   {cls.section && (
// //                     <p className="text-sm text-gray-600">
// //                       Section {cls.section}
// //                     </p>
// //                   )}
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>

// //         {/* ---------- RANK TABLE ---------- */}
// //         {selectedClass && (
// //           <div className="animate-in fade-in duration-500">
// //             <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
// //               <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-5">
// //                 <h2 className="text-2xl font-bold text-white flex items-center gap-3">
// //                   <span className="text-3xl">🏆</span>
// //                   Rankings — {selectedClass.name}
// //                 </h2>
// //                 <p className="text-blue-100 mt-1">Top performers in this class</p>
// //               </div>

// //               {loadingStudents ? (
// //                 <div className="flex items-center justify-center py-16">
// //                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
// //                 </div>
// //               ) : students.length === 0 ? (
// //                 <div className="p-8 text-center">
// //                   <div className="text-6xl mb-4">📊</div>
// //                   <p className="text-gray-500 text-lg">No student data available yet.</p>
// //                 </div>
// //               ) : (
// //                 <div className="overflow-x-auto">
// //                   <table className="min-w-full">
// //                     <thead className="bg-gray-50 border-b-2 border-gray-200">
// //                       <tr>
// //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// //                           Rank
// //                         </th>
// //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// //                           Student Name
// //                         </th>
// //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// //                           Roll No
// //                         </th>
// //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// //                           Average %
// //                         </th>
// //                         <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
// //                           Happiness %
// //                         </th>
// //                       </tr>
// //                     </thead>

// //                     <tbody className="divide-y divide-gray-200">
// //                       {students.map((stu, index) => (
// //                         <tr
// //                           key={stu.studentId}
// //                           className="hover:bg-blue-50 transition-colors duration-150"
// //                         >
// //                           <td className="px-6 py-4 whitespace-nowrap">
// //                             <div
// //                               className={`inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-lg ${getRankColor(
// //                                 index
// //                               )} shadow-sm`}
// //                             >
// //                               {getRankBadge(index)}
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 whitespace-nowrap">
// //                             <div className="flex items-center">
// //                               <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-semibold mr-3">
// //                                 {stu.name.charAt(0).toUpperCase()}
// //                               </div>
// //                               <span className="font-medium text-gray-900">
// //                                 {stu.name}
// //                               </span>
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 whitespace-nowrap text-gray-700">
// //                             <span className="font-mono bg-gray-100 px-3 py-1 rounded-lg">
// //                               {stu.rollNumber}
// //                             </span>
// //                           </td>
// //                           <td className="px-6 py-4 whitespace-nowrap">
// //                             <div className="flex items-center gap-2">
// //                               <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
// //                                 <div
// //                                   className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
// //                                   style={{ width: `${stu.avgPercent}%` }}
// //                                 ></div>
// //                               </div>
// //                               <span className="font-semibold text-gray-900 min-w-[50px]">
// //                                 {stu.avgPercent}%
// //                               </span>
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 whitespace-nowrap">
// //                             <div className="flex items-center gap-2">
// //                               <span className="text-xl">😊</span>
// //                               <span className="font-semibold text-yellow-600">
// //                                 {stu.happyPercent}%
// //                               </span>
// //                             </div>
// //                           </td>
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// import api from "@/api/api";
// import { useEffect, useState } from "react";

// interface ClassItem {
//   className: string;
//   _id: string;
//   name: string;
//   section?: string;
// }

// interface StudentRank {
//   studentId: string;
//   name: string;
//   rollNumber: string;
//   avgPercent: number;
//   happyPercent: number;
// }

// export default function ClassRankingPage() {
//   const [classes, setClasses] = useState<ClassItem[]>([]);
//   const [students, setStudents] = useState<StudentRank[]>([]);
//   const [loadingStudents, setLoadingStudents] = useState(false);
//   const [selectedId, setSelectedId] = useState("");

//   const schoolId = localStorage.getItem("schoolid");

//   useEffect(() => {
//     const fetchClasses = async () => {
//       const res = await api.get(`/classes/BySchool/${schoolId}`);
//       const data = res.data;
//       setClasses(data.classes || data || []);
//     };
//     fetchClasses();
//   }, [schoolId]);

//   const loadRanking = async (classId: string) => {
//     setSelectedId(classId);
//     setLoadingStudents(true);

//     try {
//       const res = await api.get(`/dashboard/rank/class/${classId}`);
//       setStudents(res.data.students || []);
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto p-4">

//       {/* Title */}
//       <h1 className="text-xl font-semibold mb-4">
//         Class Rankings
//       </h1>

//       {/* Class Selector */}
//       <div className="mb-6">
//         <label className="mr-2 font-medium">
//           Select Class:
//         </label>

//         <select
//           value={selectedId}
//           onChange={(e) => loadRanking(e.target.value)}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="">-- choose --</option>
//           {classes.map(cls => (
//             <option key={cls._id} value={cls._id}>
//               {cls.className}{cls.section ? ` - ${cls.section}` : ""}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Ranking Table */}
//       {selectedId && (
//         <div>
//           <h2 className="text-lg font-medium mb-2">
//             Rankings
//           </h2>

//           {loadingStudents ? (
//             <p>Loading...</p>
//           ) : students.length === 0 ? (
//             <p>No records found.</p>
//           ) : (
//             <table className="w-full border-collapse">
//               <thead>
//                 <tr className="border-b">
//                   <th className="text-left p-2">Rank</th>
//                   <th className="text-left p-2">Name</th>
//                   <th className="text-left p-2">Roll No</th>
//                   <th className="text-left p-2">Avg %</th>
//                   <th className="text-left p-2">Happy %</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {students.map((s, i) => (
//                   <tr key={s.studentId} className="border-b">
//                     <td className="p-2">{i + 1}</td>
//                     <td className="p-2">{s.name}</td>
//                     <td className="p-2">{s.rollNumber}</td>
//                     <td className="p-2">{s.avgPercent}%</td>
//                     <td className="p-2">{s.happyPercent}%</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import api from "@/api/api";
// import { useEffect, useMemo, useState } from "react";

// interface ClassItem {
//   className: string;
//   _id: string;
//   name: string;
//   section?: string;
// }

// interface StudentRank {
//   studentId: string;
//   name: string;
//   rollNumber: string;
//   avgPercent: number;
//   happyPercent: number;
// }

// export default function ClassRankingPage() {
//   const [classes, setClasses] = useState<ClassItem[]>([]);
//   const [students, setStudents] = useState<StudentRank[]>([]);
//   const [loadingStudents, setLoadingStudents] = useState(false);
//   const [selectedId, setSelectedId] = useState("");

//   const [search, setSearch] = useState("");
//   const [sortType, setSortType] = useState("");

//   const schoolId = localStorage.getItem("schoolid");

//   useEffect(() => {
//     const fetchClasses = async () => {
//       const res = await api.get(`/classes/BySchool/${schoolId}`);
//       const data = res.data;
//       setClasses(data.classes || data || []);
//     };
//     fetchClasses();
//   }, [schoolId]);

//   const loadRanking = async (classId: string) => {
//     setSelectedId(classId);
//     setLoadingStudents(true);

//     try {
//       const res = await api.get(`/dashboard/rank/class/${classId}`);
//       setStudents(res.data.students || []);
//     } finally {
//       setLoadingStudents(false);
//     }
//   };

//   // Filter + Sort logic
//   const filteredStudents = useMemo(() => {
//     let list = [...students];

//     // SEARCH
//     if (search.trim()) {
//       list = list.filter(s =>
//         s.name.toLowerCase().includes(search.toLowerCase()) ||
//         s.rollNumber.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     // SORT
//     switch (sortType) {
//       case "avgHigh":
//         list.sort((a, b) => b.avgPercent - a.avgPercent);
//         break;
//       case "avgLow":
//         list.sort((a, b) => a.avgPercent - b.avgPercent);
//         break;
//       case "happyHigh":
//         list.sort((a, b) => b.happyPercent - a.happyPercent);
//         break;
//       case "happyLow":
//         list.sort((a, b) => a.happyPercent - b.happyPercent);
//         break;
//     }

//     return list;
//   }, [students, search, sortType]);

//   return (
//     <div className="max-w-5xl mx-auto p-4">

//       <h1 className="text-xl font-semibold mb-4">
//         Class Rankings
//       </h1>

//       {/* Class Selector */}
//       <div className="mb-6">
//         <label className="mr-2 font-medium">
//           Select Class:
//         </label>

//         <select
//           value={selectedId}
//           onChange={(e) => loadRanking(e.target.value)}
//           className="border px-3 py-2 rounded"
//         >
//           <option value="">-- choose --</option>
//           {classes.map(cls => (
//             <option key={cls._id} value={cls._id}>
//               {cls.className}{cls.section ? ` - ${cls.section}` : ""}
//             </option>
//           ))}
//         </select>
//       </div>

//       {selectedId && (
//         <div>

//           {/* SEARCH + SORT BAR */}
//           <div className="flex flex-wrap gap-3 mb-4 items-center">

//             <input
//               type="text"
//               placeholder="Search name or roll no..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="border px-3 py-2 rounded w-64"
//             />

//             <select
//               value={sortType}
//               onChange={(e) => setSortType(e.target.value)}
//               className="border px-3 py-2 rounded"
//             >
//               <option value="">Sort</option>
//               <option value="avgHigh">Avg % — High to Low</option>
//               <option value="avgLow">Avg % — Low to High</option>
//               <option value="happyHigh">Happy % — High to Low</option>
//               <option value="happyLow">Happy % — Low to High</option>
//             </select>

//           </div>

//           <h2 className="text-lg font-medium mb-2">
//             Rankings
//           </h2>

//           {loadingStudents ? (
//             <p>Loading...</p>
//           ) : filteredStudents.length === 0 ? (
//             <p>No records found.</p>
//           ) : (
//             <table className="w-full border-collapse">
//               <thead>
//                 <tr className="border-b">
//                   <th className="text-left p-2">Rank</th>
//                   <th className="text-left p-2">Name</th>
//                   <th className="text-left p-2">Roll No</th>
//                   <th className="text-left p-2">Avg %</th>
//                   <th className="text-left p-2">Happy %</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredStudents.map((s, i) => (
//                   <tr key={s.studentId} className="border-b">
//                     <td className="p-2">{i + 1}</td>
//                     <td className="p-2">{s.name}</td>
//                     <td className="p-2">{s.rollNumber}</td>
//                     <td className="p-2">{s.avgPercent}%</td>
//                     <td className="p-2">{s.happyPercent}%</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}

//         </div>
//       )}
//     </div>
//   );
// }


import api from "@/api/api";
import { useEffect, useMemo, useState } from "react";

interface ClassItem {
  className: string;
  _id: string;
  name: string;
  section?: string;
}

interface StudentRank {
  studentId: string;
  name: string;
  rollNumber: string;
  avgPercent: number;
  happyPercent: number;
}

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

export default function ClassRankingPage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [students, setStudents] = useState<StudentRank[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedId, setSelectedId] = useState("");

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  const schoolId = localStorage.getItem("schoolid");

  useEffect(() => {
    const fetchClasses = async () => {
      const res = await api.get(`/classes/BySchool/${schoolId}`);
      const data = res.data;
      setClasses(data.classes || data || []);
    };
    fetchClasses();
  }, [schoolId]);

  const loadRanking = async (classId: string) => {
    // Prevent double calls (UI safe)
    if (loadingStudents) return;

    setSelectedId(classId);
    setLoadingStudents(true);

    try {
      const res = await api.get(`/dashboard/rank/class/${classId}`);
      setStudents(res.data.students || []);
    } finally {
      setLoadingStudents(false);
    }
  };

  // Filter + Sort logic
  const filteredStudents = useMemo(() => {
    let list = [...students];

    // SEARCH
    if (search.trim()) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.rollNumber.toLowerCase().includes(search.toLowerCase())
      );
    }

    // SORT
    switch (sortType) {
      case "avgHigh":
        list.sort((a, b) => b.avgPercent - a.avgPercent);
        break;
      case "avgLow":
        list.sort((a, b) => a.avgPercent - b.avgPercent);
        break;
      case "happyHigh":
        list.sort((a, b) => b.happyPercent - a.happyPercent);
        break;
      case "happyLow":
        list.sort((a, b) => a.happyPercent - b.happyPercent);
        break;
    }

    return list;
  }, [students, search, sortType]);

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold truncate">Class Rankings</h1>
        <p className="text-sm text-muted-foreground truncate">
          Select a class to view student performance ranking
        </p>
      </div>

      {/* Class Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="font-medium text-sm">Select Class:</label>

        <select
          value={selectedId}
          onChange={(e) => loadRanking(e.target.value)}
          disabled={loadingStudents}
          className="border px-3 py-2 rounded w-full sm:w-72"
        >
          <option value="">-- choose --</option>
          {classes.map((cls) => (
            <option key={cls._id} value={cls._id}>
              {truncate(
                `${cls.className}${cls.section ? ` - ${cls.section}` : ""}`,
                20
              )}
            </option>
          ))}
        </select>
      </div>

      {selectedId && (
        <div className="space-y-4">
          {/* SEARCH + SORT BAR */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-stretch sm:items-center">
            <input
              type="text"
              placeholder="Search name or roll no..."
              value={search}
              disabled={loadingStudents}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-3 py-2 rounded w-full sm:w-64"
            />

            <select
              value={sortType}
              disabled={loadingStudents}
              onChange={(e) => setSortType(e.target.value)}
              className="border px-3 py-2 rounded w-full sm:w-auto"
            >
              <option value="">Sort</option>
              <option value="avgHigh">Avg % — High to Low</option>
              <option value="avgLow">Avg % — Low to High</option>
              <option value="happyHigh">Happy % — High to Low</option>
              <option value="happyLow">Happy % — Low to High</option>
            </select>
          </div>

          <h2 className="text-lg font-medium truncate">Rankings</h2>

          {loadingStudents ? (
            <div className="flex items-center justify-center rounded-xl border bg-card p-8">
              <p className="text-sm text-muted-foreground">Loading rankings...</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="flex items-center justify-center rounded-xl border bg-card p-8">
              <p className="text-sm text-muted-foreground">No records found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border bg-card">
              <table className="w-full border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b bg-muted/40">
                    <th className="text-left p-3 text-sm font-semibold">Rank</th>
                    <th className="text-left p-3 text-sm font-semibold">Name</th>
                    <th className="text-left p-3 text-sm font-semibold">
                      Roll No
                    </th>
                    <th className="text-left p-3 text-sm font-semibold">Avg %</th>
                    <th className="text-left p-3 text-sm font-semibold">
                      Happy %
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((s, i) => (
                    <tr
                      key={s.studentId}
                      className="border-b hover:bg-muted/30 transition-colors"
                    >
                      <td className="p-3 text-sm">{i + 1}</td>

                      <td className="p-3 text-sm" title={s.name}>
                        {truncate(s.name, 10)}
                      </td>

                      <td className="p-3 text-sm" title={s.rollNumber}>
                        {truncate(s.rollNumber, 10)}
                      </td>

                      <td className="p-3 text-sm">{s.avgPercent}%</td>
                      <td className="p-3 text-sm">{s.happyPercent}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
