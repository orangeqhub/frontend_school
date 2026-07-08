// // // import React, { useState, useEffect } from 'react';
// // // import { Calendar, Smile, MessageCircle, RefreshCw } from 'lucide-react';

// // // const FeedbackTimeline = () => {
// // //   const [period, setPeriod] = useState('30days');
// // //   const [feedbackData, setFeedbackData] = useState(null);
// // //   const [loading, setLoading] = useState(true);

// // //   const studentId =localStorage.getItem("studentId"); // Replace with actual student ID
// // //   const API_URL = "https://backend-node-8fmk.onrender.com"; // Replace with your API URL

// // //   useEffect(() => {
// // //     fetchFeedback();
// // //   }, [period]);

// // //   const fetchFeedback = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const response = await fetch(
// // //         `${API_URL}/api/feedback/student/${studentId}/timeline?period=${period}`
// // //       );
      
// // //       if (!response.ok) {
// // //         throw new Error(`HTTP error! status: ${response.status}`);
// // //       }
      
// // //       const data = await response.json();
      
// // //       if (data.success) {
// // //         setFeedbackData(data);
// // //       } else {
// // //         console.error('API returned error:', data.message);
// // //         setFeedbackData({ feedbacks: [], totalHappyFeedbacks: 0 });
// // //       }
// // //     } catch (error) {
// // //       console.error('Error fetching feedback:', error);
// // //       setFeedbackData({ feedbacks: [], totalHappyFeedbacks: 0 });
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const periods = [
// // //     { value: '30days', label: 'Last 30 Days' },
// // //     { value: '3months', label: 'Last 3 Months' },
// // //     { value: '6months', label: 'Last 6 Months' },
// // //     { value: '1year', label: 'Last 1 Year' }
// // //   ];

// // //   const formatDate = (dateString) => {
// // //     return new Date(dateString).toLocaleDateString('en-US', {
// // //       weekday: 'long',
// // //       month: 'short',
// // //       day: 'numeric',
// // //       year: 'numeric'
// // //     });
// // //   };

// // //   const formatTime = (dateString) => {
// // //     return new Date(dateString).toLocaleTimeString('en-US', {
// // //       hour: '2-digit',
// // //       minute: '2-digit'
// // //     });
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 flex items-center justify-center">
// // //         <div className="text-center">
// // //           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
// // //           <p className="text-gray-600 text-lg">Loading your happy moments...</p>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
// // //       <div className="max-w-5xl mx-auto">
// // //         {/* Header */}
// // //         <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// // //           <div className="flex items-start justify-between">
// // //             <div>
// // //               <div className="flex items-center gap-3 mb-2">
// // //                 <Smile className="text-yellow-500" size={40} strokeWidth={2.5} />
// // //                 <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
// // //                   Happy Moments Timeline
// // //                 </h1>
// // //               </div>
// // //               <p className="text-gray-600 text-lg">Your positive feedback journey</p>
// // //             </div>
// // //             <button
// // //               onClick={fetchFeedback}
// // //               className="p-3 rounded-full hover:bg-gray-100 transition-colors"
// // //               title="Refresh"
// // //             >
// // //               <RefreshCw size={20} className="text-gray-600" />
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Period Selector */}
// // //         <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
// // //           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
// // //             Select Time Period
// // //           </h2>
// // //           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
// // //             {periods.map((p) => (
// // //               <button
// // //                 key={p.value}
// // //                 onClick={() => setPeriod(p.value)}
// // //                 className={`px-6 py-4 rounded-2xl font-semibold transition-all duration-200 ${
// // //                   period === p.value
// // //                     ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
// // //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-102'
// // //                 }`}
// // //               >
// // //                 {p.label}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         </div>

// // //         {/* Stats Card */}
// // //         <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-3xl shadow-xl p-8 mb-6 text-white relative overflow-hidden">
// // //           <div className="relative z-10 flex items-center justify-between">
// // //             <div>
// // //               <p className="text-sm uppercase tracking-wide opacity-90 mb-2 font-semibold">
// // //                 Total Happy Feedbacks
// // //               </p>
// // //               <p className="text-6xl sm:text-7xl font-bold mb-2">
// // //                 {feedbackData?.totalHappyFeedbacks || 0}
// // //               </p>
// // //               <p className="text-sm opacity-80">Keep up the great work!</p>
// // //             </div>
// // //             <div className="hidden sm:block">
// // //               <Smile size={120} className="opacity-20" strokeWidth={1.5} />
// // //             </div>
// // //           </div>
// // //           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
// // //           <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
// // //         </div>

// // //         {/* Timeline */}
// // //         <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
// // //           <div className="flex items-center gap-3 mb-8">
// // //             <Calendar size={28} className="text-indigo-600" />
// // //             <h2 className="text-2xl font-bold text-gray-800">Timeline</h2>
// // //           </div>

// // //           {feedbackData?.feedbacks && feedbackData.feedbacks.length > 0 ? (
// // //             <div className="space-y-6">
// // //               {feedbackData.feedbacks.map((feedback, index) => (
// // //                 <div
// // //                   key={feedback._id}
// // //                   className="relative pl-8 sm:pl-12 pb-6 border-l-4 border-yellow-300 last:border-l-0 last:pb-0"
// // //                 >
// // //                   {/* Timeline dot with pulse animation */}
// // //                   <div className="absolute left-0 top-2 -translate-x-[10px]">
// // //                     <div className="w-5 h-5 bg-yellow-400 rounded-full border-4 border-white shadow-lg"></div>
// // //                     {index === 0 && (
// // //                       <div className="absolute inset-0 w-5 h-5 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
// // //                     )}
// // //                   </div>

// // //                   {/* Content Card */}
// // //                   <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
// // //                     <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
// // //                       <div className="flex items-center gap-3">
// // //                         <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center shadow-md">
// // //                           <Smile className="text-white" size={24} strokeWidth={2.5} />
// // //                         </div>
// // //                         <div>
// // //                           <h3 className="font-bold text-gray-800 text-lg">
// // //                             Happy Feedback
// // //                           </h3>
// // //                           <p className="text-sm text-gray-500">
// // //                             {formatTime(feedback.sessionDate)}
// // //                           </p>
// // //                         </div>
// // //                       </div>
// // //                       <div className="text-right">
// // //                         <p className="text-sm font-semibold text-gray-700">
// // //                           {formatDate(feedback.sessionDate)}
// // //                         </p>
// // //                       </div>
// // //                     </div>

// // //                     {feedback.comment && (
// // //                       <div className="bg-white rounded-xl p-4 mb-4 border-l-4 border-yellow-400">
// // //                         <div className="flex gap-3">
// // //                           <MessageCircle size={20} className="text-yellow-500 mt-1 flex-shrink-0" />
// // //                           <p className="text-gray-700 leading-relaxed">
// // //                             "{feedback.comment}"
// // //                           </p>
// // //                         </div>
// // //                       </div>
// // //                     )}

// // //                     {feedback.teacherId?.name && (
// // //                       <div className="flex items-center gap-2 text-sm">
// // //                         <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
// // //                           <span className="text-indigo-600 font-semibold text-xs">
// // //                             {feedback.teacherId.name.charAt(0)}
// // //                           </span>
// // //                         </div>
// // //                         <span className="text-gray-600">
// // //                           <span className="font-semibold">Teacher:</span> {feedback.teacherId.name}
// // //                         </span>
// // //                       </div>
// // //                     )}
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           ) : (
// // //             <div className="text-center py-16">
// // //               <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
// // //                 <Smile size={64} className="text-gray-300" strokeWidth={1.5} />
// // //               </div>
// // //               <h3 className="text-xl font-semibold text-gray-700 mb-2">
// // //                 No Happy Feedback Yet
// // //               </h3>
// // //               <p className="text-gray-500 text-lg">
// // //                 No happy feedback found for this period
// // //               </p>
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* Footer */}
// // //         <div className="text-center mt-8 text-gray-500 text-sm">
// // //           <p>Showing feedback from {periods.find(p => p.value === period)?.label.toLowerCase()}</p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default FeedbackTimeline;

// // import React, { useState, useEffect } from 'react';
// // import { Calendar, Smile, TrendingUp, BarChart3 } from 'lucide-react';
// // import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
// // import api from '@/api/api';

// // const FeedbackGraphs = () => {
// //   const [period, setPeriod] = useState('30days');
// //   const [feedbackData, setFeedbackData] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   const studentId = localStorage.getItem("studentId"); // Replace with actual student ID

// //   useEffect(() => {
// //     fetchFeedback();
// //   }, [period]);

// //   const fetchFeedback = async () => {
// //     setLoading(true);
// //     try {
// //       const response = await api.get(
// //         `/feedback/student/${studentId}/timeline?period=${period}`
// //       );
      
// //       if (!response.data) {
// //         throw new Error(`HTTP error! status: ${response.status}`);
// //       }
      
// //       const data = await response.data;
      
// //       if (data.success) {
// //         setFeedbackData(data);
// //       } else {
// //         console.error('API returned error:', data.message);
// //         setFeedbackData({ feedbacks: [], totalHappyFeedbacks: 0 });
// //       }
// //     } catch (error) {
// //       console.error('Error fetching feedback:', error);
// //       setFeedbackData({ feedbacks: [], totalHappyFeedbacks: 0 });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const periods = [
// //     { value: '30days', label: 'Last 30 Days' },
// //     { value: '3months', label: 'Last 3 Months' },
// //     { value: '6months', label: 'Last 6 Months' },
// //     { value: '1year', label: 'Last 1 Year' }
// //   ];

// //   // Process data for charts
// //   const processDataForCharts = () => {
// //     if (!feedbackData?.feedbacks || feedbackData.feedbacks.length === 0) {
// //       return { dailyData: [], weeklyData: [], monthlyData: [], teacherData: [] };
// //     }

// //     const feedbacks = feedbackData.feedbacks;

// //     // Group by date
// //     const byDate = {};
// //     feedbacks.forEach(f => {
// //       const date = new Date(f.sessionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
// //       byDate[date] = (byDate[date] || 0) + 1;
// //     });

// //     const dailyData = Object.entries(byDate).map(([date, count]) => ({
// //       date,
// //       happy: count
// //     })).reverse();

// //     // Group by week
// //     const byWeek = {};
// //     feedbacks.forEach(f => {
// //       const date = new Date(f.sessionDate);
// //       const weekStart = new Date(date.setDate(date.getDate() - date.getDay()));
// //       const weekLabel = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
// //       byWeek[weekLabel] = (byWeek[weekLabel] || 0) + 1;
// //     });

// //     const weeklyData = Object.entries(byWeek).map(([week, count]) => ({
// //       week,
// //       happy: count
// //     }));

// //     // Group by month
// //     const byMonth = {};
// //     feedbacks.forEach(f => {
// //       const month = new Date(f.sessionDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
// //       byMonth[month] = (byMonth[month] || 0) + 1;
// //     });

// //     const monthlyData = Object.entries(byMonth).map(([month, count]) => ({
// //       month,
// //       happy: count
// //     }));

// //     // Group by teacher
// //     const byTeacher = {};
// //     feedbacks.forEach(f => {
// //       const teacher = f.teacherId?.name || 'Unknown';
// //       byTeacher[teacher] = (byTeacher[teacher] || 0) + 1;
// //     });

// //     const teacherData = Object.entries(byTeacher).map(([name, value]) => ({
// //       name,
// //       value
// //     }));

// //     return { dailyData, weeklyData, monthlyData, teacherData };
// //   };

// //   const { dailyData, weeklyData, monthlyData, teacherData } = processDataForCharts();

// //   const COLORS = ['#fbbf24', '#fb923c', '#f97316', '#ea580c', '#c2410c'];

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6 flex items-center justify-center">
// //         <div className="text-center">
// //           <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
// //           <p className="text-gray-600 text-lg">Loading feedback analytics...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
// //       <div className="max-w-7xl mx-auto">
// //         {/* Header */}
// //         <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// //           <div className="flex items-center gap-3 mb-2">
// //             <BarChart3 className="text-indigo-600" size={40} strokeWidth={2.5} />
// //             <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
// //               Happy Feedback Analytics
// //             </h1>
// //           </div>
// //           <p className="text-gray-600 text-lg">Visual insights into your positive feedback journey</p>
// //         </div>

// //         {/* Period Selector */}
// //         <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
// //           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
// //             Select Time Period
// //           </h2>
// //           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
// //             {periods.map((p) => (
// //               <button
// //                 key={p.value}
// //                 onClick={() => setPeriod(p.value)}
// //                 className={`px-6 py-4 rounded-2xl font-semibold transition-all duration-200 ${
// //                   period === p.value
// //                     ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
// //                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
// //                 }`}
// //               >
// //                 {p.label}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Stats Overview */}
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
// //           <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl shadow-xl p-6 text-white">
// //             <Smile className="mb-3" size={32} />
// //             <p className="text-sm uppercase tracking-wide opacity-90 mb-1">Total Happy Feedbacks</p>
// //             <p className="text-5xl font-bold">{feedbackData?.totalHappyFeedbacks || 0}</p>
// //           </div>
          
// //           <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl shadow-xl p-6 text-white">
// //             <TrendingUp className="mb-3" size={32} />
// //             <p className="text-sm uppercase tracking-wide opacity-90 mb-1">Average per Week</p>
// //             <p className="text-5xl font-bold">
// //               {weeklyData.length > 0 ? Math.round(feedbackData.totalHappyFeedbacks / weeklyData.length) : 0}
// //             </p>
// //           </div>
          
// //           <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-3xl shadow-xl p-6 text-white">
// //             <Calendar className="mb-3" size={32} />
// //             <p className="text-sm uppercase tracking-wide opacity-90 mb-1">Active Teachers</p>
// //             <p className="text-5xl font-bold">{teacherData.length}</p>
// //           </div>
// //         </div>

// //         {feedbackData?.feedbacks && feedbackData.feedbacks.length > 0 ? (
// //           <>
// //             {/* Daily Trend - Area Chart */}
// //             <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// //               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
// //                 <TrendingUp className="text-indigo-600" size={28} />
// //                 Daily Happy Feedback Trend
// //               </h2>
// //               <ResponsiveContainer width="100%" height={300}>
// //                 <AreaChart data={dailyData}>
// //                   <defs>
// //                     <linearGradient id="colorHappy" x1="0" y1="0" x2="0" y2="1">
// //                       <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8}/>
// //                       <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
// //                     </linearGradient>
// //                   </defs>
// //                   <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
// //                   <XAxis dataKey="date" stroke="#6b7280" />
// //                   <YAxis stroke="#6b7280" />
// //                   <Tooltip 
// //                     contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
// //                   />
// //                   <Area 
// //                     type="monotone" 
// //                     dataKey="happy" 
// //                     stroke="#fbbf24" 
// //                     strokeWidth={3}
// //                     fillOpacity={1} 
// //                     fill="url(#colorHappy)" 
// //                   />
// //                 </AreaChart>
// //               </ResponsiveContainer>
// //             </div>

// //             {/* Weekly Overview - Bar Chart */}
// //             <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// //               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
// //                 <BarChart3 className="text-indigo-600" size={28} />
// //                 Weekly Happy Feedback Summary
// //               </h2>
// //               <ResponsiveContainer width="100%" height={300}>
// //                 <BarChart data={weeklyData}>
// //                   <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
// //                   <XAxis dataKey="week" stroke="#6b7280" />
// //                   <YAxis stroke="#6b7280" />
// //                   <Tooltip 
// //                     contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
// //                   />
// //                   <Legend />
// //                   <Bar dataKey="happy" fill="#fbbf24" radius={[8, 8, 0, 0]} name="Happy Feedbacks" />
// //                 </BarChart>
// //               </ResponsiveContainer>
// //             </div>

// //             {/* Monthly Trend - Line Chart */}
// //             <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// //               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
// //                 <Calendar className="text-indigo-600" size={28} />
// //                 Monthly Happy Feedback Trend
// //               </h2>
// //               <ResponsiveContainer width="100%" height={300}>
// //                 <LineChart data={monthlyData}>
// //                   <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
// //                   <XAxis dataKey="month" stroke="#6b7280" />
// //                   <YAxis stroke="#6b7280" />
// //                   <Tooltip 
// //                     contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '12px' }}
// //                   />
// //                   <Legend />
// //                   <Line 
// //                     type="monotone" 
// //                     dataKey="happy" 
// //                     stroke="#6366f1" 
// //                     strokeWidth={3}
// //                     dot={{ fill: '#6366f1', r: 6 }}
// //                     name="Happy Feedbacks"
// //                   />
// //                 </LineChart>
// //               </ResponsiveContainer>
// //             </div>

// //             {/* Teacher Distribution - Pie Chart */}
// //             {/* <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-6">
// //               <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
// //                 <Smile className="text-indigo-600" size={28} />
// //                 Happy Feedback by Teacher
// //               </h2>
// //               <div className="flex flex-col lg:flex-row items-center justify-around gap-8">
// //                 <ResponsiveContainer width="100%" height={300} className="lg:w-1/2">
// //                   <PieChart>
// //                     <Pie
// //                       data={teacherData}
// //                       cx="50%"
// //                       cy="50%"
// //                       labelLine={false}
// //                       label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
// //                       outerRadius={100}
// //                       fill="#8884d8"
// //                       dataKey="value"
// //                     >
// //                       {teacherData.map((entry, index) => (
// //                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
// //                       ))}
// //                     </Pie>
// //                     <Tooltip />
// //                   </PieChart>
// //                 </ResponsiveContainer> */}
                
// //                 {/* <div className="lg:w-1/2 space-y-3">
// //                   {teacherData.map((teacher, index) => (
// //                     <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
// //                       <div className="flex items-center gap-3">
// //                         <div 
// //                           className="w-4 h-4 rounded-full"
// //                           style={{ backgroundColor: COLORS[index % COLORS.length] }}
// //                         ></div>
// //                         <span className="font-semibold text-gray-700">{teacher.name}</span>
// //                       </div>
// //                       <span className="text-2xl font-bold text-gray-800">{teacher.value}</span>
// //                     </div>
// //                   ))}
// //                 </div> */}
// //               {/* </div> */}
// //             {/* </div> */}
// //           </>
// //         ) : (
// //           <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
// //             <Smile size={64} className="text-gray-300 mx-auto mb-4" />
// //             <h3 className="text-2xl font-bold text-gray-700 mb-2">No Data Available</h3>
// //             <p className="text-gray-500">No happy feedback found for this period</p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default FeedbackGraphs;]



// import React, { useEffect, useState, useMemo } from "react";
// import {
//   Calendar,
//   Smile,
//   TrendingUp,
//   BarChart3
// } from "lucide-react";
// import {
//   AreaChart,
//   Area,
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer
// } from "recharts";
// import api from "@/api/api";

// const FeedbackGraphs = () => {
//   const [period, setPeriod] = useState("30days");
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const studentId = localStorage.getItem("studentId");

//   useEffect(() => {
//     fetchFeedback();
//   }, [period]);

//   const fetchFeedback = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get(
//         `/feedback/student/${studentId}/timeline?period=${period}`
//       );
//       setData(res.data);
//     } catch (err) {
//       console.error(err);
//       setData(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= DAILY DATA (30 DAYS) =================
//   const dailyData = useMemo(() => {
//     if (!data?.timeline) return [];

//     return Object.entries(data.timeline)
//       .map(([date, items]) => ({
//         date,
//         happy: items.length
//       }))
//       .sort((a, b) => new Date(a.date) - new Date(b.date));
//   }, [data]);

//   // ================= WEEKLY DATA (3 MONTHS) =================
//   const weeklyData = useMemo(() => {
//     if (!data?.feedbacks) return [];

//     const map = {};
//     data.feedbacks.forEach(f => {
//       const d = new Date(f.sessionDate);
//       const year = d.getFullYear();
//       const week = Math.ceil(
//         (((d - new Date(year, 0, 1)) / 86400000) +
//           new Date(year, 0, 1).getDay() + 1) / 7
//       );
//       const key = `${year}-W${week}`;
//       map[key] = (map[key] || 0) + 1;
//     });

//     return Object.entries(map)
//       .map(([week, happy]) => ({ week, happy }))
//       .sort((a, b) => a.week.localeCompare(b.week));
//   }, [data]);

//   // ================= MONTHLY DATA (6 MONTHS / 1 YEAR) =================
//   const monthlyData = useMemo(() => {
//     if (!data?.feedbacks) return [];

//     const map = {};
//     data.feedbacks.forEach(f => {
//       const d = new Date(f.sessionDate);
//       const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
//       map[key] = (map[key] || 0) + 1;
//     });

//     return Object.entries(map)
//       .map(([month, happy]) => ({ month, happy }))
//       .sort((a, b) => a.month.localeCompare(b.month));
//   }, [data]);

//   if (loading) {
//     return (
//       <div className="h-screen flex items-center justify-center">
//         Loading...
//       </div>
//     );
//   }

//   if (!data) {
//     return <div className="text-center">No Data</div>;
//   }

//   return (
//     <div className="p-6 space-y-6">
//       {/* PERIOD SELECTOR */}
//       <div className="flex gap-3">
//         {["30days", "3months", "6months", "1year"].map(p => (
//           <button
//             key={p}
//             onClick={() => setPeriod(p)}
//             className={`px-4 py-2 rounded ${
//               period === p ? "bg-indigo-600 text-white" : "bg-gray-200"
//             }`}
//           >
//             {p}
//           </button>
//         ))}
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-3 gap-4">
//         <div className="p-4 bg-indigo-400 rounded text-white">
//           <Smile /> Total Happy
//           <div className="text-3xl font-bold">
//             {data.totalHappyFeedbacks}
//           </div>
//         </div>
//         <div className="p-4 bg-indigo-500 rounded text-white">
//           <TrendingUp /> Average
//           <div className="text-3xl font-bold">
//             {dailyData.length
//               ? Math.round(data.totalHappyFeedbacks / dailyData.length)
//               : 0}
//           </div>
//         </div>
//         <div className="p-4 bg-indigo-500 rounded text-white">
//           <Calendar /> Days Active
//           <div className="text-3xl font-bold">
//             {dailyData.length}
//           </div>
//         </div>
//       </div>

//       {/* GRAPH */}
//       {period === "30days" && (
//         <ResponsiveContainer width="100%" height={300}>
//           <AreaChart data={dailyData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="date" />
//             <YAxis />
//             <Tooltip />
//             <Area dataKey="happy" stroke="#facc15" fill="#fde68a" />
//           </AreaChart>
//         </ResponsiveContainer>
//       )}

//       {period === "3months" && (
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={weeklyData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="week" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="happy" fill="#6366f1" />
//           </BarChart>
//         </ResponsiveContainer>
//       )}

//       {(period === "6months" || period === "1year") && (
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={monthlyData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="month" />
//             <YAxis />
//             <Tooltip />
//             <Line dataKey="happy" stroke="#ec4899" />
//           </LineChart>
//         </ResponsiveContainer>
//       )}
//     </div>
//   );
// };

// export default FeedbackGraphs;


import React, { useEffect, useMemo, useState } from "react";
import { Calendar, Smile, TrendingUp, BarChart3, Loader2 } from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "@/api/api";

/** 🔥 Helper: truncate long text safely */
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

const periodOptions = [
  { key: "30days", label: "Last 30 Days" },
  { key: "3months", label: "Last 3 Months" },
  { key: "6months", label: "Last 6 Months" },
  { key: "1year", label: "Last 1 Year" },
];

const FeedbackGraphs = () => {
  const [period, setPeriod] = useState("30days");
  const [data, setData] = useState<any>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false); // prevents double taps

  const studentId = localStorage.getItem("studentId");

  useEffect(() => {
    fetchFeedback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const fetchFeedback = async () => {
    if (!studentId) {
      setData(null);
      setLoading(false);
      return;
    }

    // Prevent double taps / double API calls
    if (refreshing) return;

    try {
      setRefreshing(true);
      setLoading(true);

      const res = await api.get(
        `/feedback/student/${studentId}/timeline?period=${period}`
      );

      setData(res.data);
    } catch (err) {
      console.error(err);
      setData(null);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ================= DAILY DATA (30 DAYS) =================
  const dailyData = useMemo(() => {
    if (!data?.timeline) return [];

    return Object.entries(data.timeline)
      .map(([date, items]: any) => ({
        date,
        happy: Array.isArray(items) ? items.length : 0,
      }))
      .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data]);

  // ================= WEEKLY DATA (3 MONTHS) =================
  const weeklyData = useMemo(() => {
    if (!data?.feedbacks) return [];

    const map: Record<string, number> = {};

    data.feedbacks.forEach((f: any) => {
      const d = new Date(f.sessionDate);
      const year = d.getFullYear();
      const week = Math.ceil(
        (((d.getTime() - new Date(year, 0, 1).getTime()) / 86400000) +
          new Date(year, 0, 1).getDay() +
          1) /
          7
      );

      const key = `${year}-W${week}`;
      map[key] = (map[key] || 0) + 1;
    });

    return Object.entries(map)
      .map(([week, happy]) => ({ week, happy }))
      .sort((a, b) => a.week.localeCompare(b.week));
  }, [data]);

  // ================= MONTHLY DATA (6 MONTHS / 1 YEAR) =================
  const monthlyData = useMemo(() => {
    if (!data?.feedbacks) return [];

    const map: Record<string, number> = {};

    data.feedbacks.forEach((f: any) => {
      const d = new Date(f.sessionDate);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      map[key] = (map[key] || 0) + 1;
    });

    return Object.entries(map)
      .map(([month, happy]) => ({ month, happy }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }, [data]);

  // ---------- UI States ----------
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin" />
          <p className="text-sm">Loading feedback analytics...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-2">
          <p className="text-lg font-semibold">No Data</p>
          <p className="text-sm text-muted-foreground">
            No happy feedback found for this period.
          </p>
          <button
            onClick={fetchFeedback}
            disabled={refreshing}
            className={`px-4 py-2 rounded-lg text-white ${
              refreshing ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600"
            }`}
          >
            {refreshing ? "Refreshing..." : "Retry"}
          </button>
        </div>
      </div>
    );
  }

  const totalHappy = data?.totalHappyFeedbacks || 0;

  const avg =
    period === "30days"
      ? dailyData.length
        ? Math.round(totalHappy / dailyData.length)
        : 0
      : period === "3months"
      ? weeklyData.length
        ? Math.round(totalHappy / weeklyData.length)
        : 0
      : monthlyData.length
      ? Math.round(totalHappy / monthlyData.length)
      : 0;

  const activeCount =
    period === "30days"
      ? dailyData.length
      : period === "3months"
      ? weeklyData.length
      : monthlyData.length;

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
            <BarChart3 className="h-7 w-7 text-indigo-600" />
            Feedback Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Visual insights into your happy feedback journey
          </p>
        </div>

        <button
          onClick={fetchFeedback}
          disabled={refreshing}
          className={`px-4 py-2 rounded-lg text-white transition ${
            refreshing ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* PERIOD SELECTOR */}
      <div className="flex flex-wrap gap-3">
        {periodOptions.map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            disabled={refreshing}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              period === p.key
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            } ${refreshing ? "opacity-60 cursor-not-allowed" : ""}`}
            title={p.label}
          >
            {truncateText(p.label, 14)}
          </button>
        ))}
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-indigo-500 rounded-xl text-white shadow-md">
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Smile className="h-4 w-4" />
            Total Happy
          </div>
          <div className="text-3xl font-bold mt-2">{totalHappy}</div>
        </div>

        <div className="p-5 bg-indigo-600 rounded-xl text-white shadow-md">
          <div className="flex items-center gap-2 text-sm opacity-90">
            <TrendingUp className="h-4 w-4" />
            Average
          </div>
          <div className="text-3xl font-bold mt-2">{avg}</div>
        </div>

        <div className="p-5 bg-indigo-700 rounded-xl text-white shadow-md">
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Calendar className="h-4 w-4" />
            Active
          </div>
          <div className="text-3xl font-bold mt-2">{activeCount}</div>
        </div>
      </div>

      {/* GRAPH */}
      <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
        <h2 className="text-lg font-semibold mb-4">
          {period === "30days"
            ? "Daily Trend"
            : period === "3months"
            ? "Weekly Summary"
            : "Monthly Trend"}
        </h2>

        {period === "30days" && (
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(v) => truncateText(v, 6)} />
              <YAxis />
              <Tooltip />
              <Area dataKey="happy" stroke="#facc15" fill="#fde68a" />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {period === "3months" && (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" tickFormatter={(v) => truncateText(v, 8)} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="happy" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        )}

        {(period === "6months" || period === "1year") && (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tickFormatter={(v) => truncateText(v, 7)} />
              <YAxis />
              <Tooltip />
              <Line dataKey="happy" stroke="#ec4899" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default FeedbackGraphs;
