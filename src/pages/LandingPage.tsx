// // // // src/pages/LandingPage.tsx
// // // import { useEffect, useRef } from 'react';
// // // import { useNavigate } from 'react-router-dom';
// // // import QRCode from 'qrcode';

// // // const LandingPage = () => {
// // //   const navigate = useNavigate();
// // //   const qrCodeRef = useRef<HTMLCanvasElement>(null);

// // //   useEffect(() => {
// // //     // Check if user is already logged in
// // //     const token = localStorage.getItem('token');
// // //     const role = localStorage.getItem('role');

// // //     if (token && role) {
// // //       // Redirect to appropriate dashboard based on role
// // //       const rolePaths: Record<string, string> = {
// // //         admin: '/admin/dashboard',
// // //         staff: '/staff/dashboard',
// // //         teacher: '/teacher/dashboard',
// // //         student: '/student/dashboard',
// // //       };
// // //       navigate(rolePaths[role] || '/login');
// // //     }
// // //   }, [navigate]);

// // //   useEffect(() => {
// // //     // Generate QR code for APK download
// // //     if (qrCodeRef.current) {
// // //       const apkUrl = `${window.location.origin}/edumanage.apk`;
// // //       QRCode.toCanvas(qrCodeRef.current, apkUrl, {
// // //         width: 144,
// // //         margin: 1,
// // //         color: {
// // //           dark: '#6366f1',
// // //           light: '#ffffff'
// // //         }
// // //       });
// // //     }
// // //   }, []);

// // //   const handleGetStarted = () => {
// // //     navigate('/login');
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">
// // //       {/* Animated Background Elements */}
// // //       <div className="absolute inset-0">
// // //         <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
// // //         <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
// // //         <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
// // //       </div>

// // //       <div className="container mx-auto px-6 py-16 relative z-10 max-w-6xl">
// // //         {/* Header */}
// // //         <div className="text-center mb-16">
// // //           <div className="inline-block mb-6">
// // //             <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-5xl shadow-xl transform hover:rotate-12 transition-transform duration-300">
// // //               🎓
// // //             </div>
// // //           </div>
// // //           <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-lg">
// // //             EduManage
// // //           </h1>
// // //           <p className="text-lg md:text-xl text-white/90 font-light">
// // //             Modern Education Management Platform
// // //           </p>
// // //         </div>

// // //         {/* Cards Grid */}
// // //         <div className="grid md:grid-cols-2 gap-6 mb-10">
// // //           {/* Web Platform Card */}
// // //           <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
// // //             <div className="flex items-center gap-3 mb-6">
// // //               <span className="text-4xl">🌐</span>
// // //               <h2 className="text-2xl font-bold text-gray-800">Web Platform</h2>
// // //             </div>

// // //             {/* Browser Mockup */}
// // //             <div className="bg-gray-50 rounded-xl overflow-hidden mb-6 border border-gray-200 shadow-md">
// // //               <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-2 flex items-center gap-2">
// // //                 <div className="flex gap-1.5">
// // //                   <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
// // //                   <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
// // //                   <div className="w-2.5 h-2.5 rounded-full bg-white/40" />
// // //                 </div>
// // //                 <div className="flex-1 bg-white/20 rounded px-3 py-1 text-white text-xs font-mono ml-2">
// // //                   edumanage.iamkrishna.info
// // //                 </div>
// // //               </div>
// // //               <div className="bg-gradient-to-br from-indigo-400 to-purple-500 p-12 flex items-center justify-center">
// // //                 <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl shadow-lg border-2 border-white/30">
// // //                   ✓
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             <div className="text-center mb-6">
// // //               <button
// // //                 onClick={handleGetStarted}
// // //                 className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg text-base font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
// // //               >
// // //                 <span>🚀</span>
// // //                 <span>Get Started</span>
// // //               </button>
// // //             </div>

// // //             <div className="grid grid-cols-2 gap-3">
// // //               <div className="bg-gray-50 rounded-xl p-4 text-center hover:bg-white hover:shadow-sm transition-all">
// // //                 <div className="text-3xl mb-2">📊</div>
// // //                 <h4 className="font-semibold text-gray-800 text-sm mb-1">Analytics</h4>
// // //                 <p className="text-xs text-gray-600">Real-time insights</p>
// // //               </div>
// // //               <div className="bg-gray-50 rounded-xl p-4 text-center hover:bg-white hover:shadow-sm transition-all">
// // //                 <div className="text-3xl mb-2">⚡</div>
// // //                 <h4 className="font-semibold text-gray-800 text-sm mb-1">Fast</h4>
// // //                 <p className="text-xs text-gray-600">Lightning speed</p>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Mobile App Card */}
// // //           <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
// // //             <div className="flex items-center gap-3 mb-6">
// // //               <span className="text-4xl">📱</span>
// // //               <h2 className="text-2xl font-bold text-gray-800">Mobile App</h2>
// // //             </div>

// // //             <div className="text-center my-8">
// // //               <div className="text-base text-gray-700 font-semibold mb-4">Scan QR Code</div>
// // //               <div className="inline-block bg-white p-4 rounded-xl shadow-md border-2 border-gray-200">
// // //                 <canvas ref={qrCodeRef} className="w-36 h-36" />
// // //               </div>
// // //               <div className="text-gray-600 mt-4 text-sm">
// // //                 📲 Download on your phone
// // //               </div>
// // //             </div>

// // //             <div className="flex flex-col gap-3 mb-6">
// // //               <a
// // //                 href="./edumanage.apk"
// // //                 download
// // //                 className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg text-base font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
// // //               >
// // //                 <span>⬇️</span>
// // //                 <span>Download APK</span>
// // //               </a>
// // //               <button
// // //                 onClick={handleGetStarted}
// // //                 className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-indigo-600 border-2 border-indigo-500 rounded-lg text-base font-semibold hover:bg-indigo-50 transform hover:scale-105 transition-all duration-300"
// // //               >
// // //                 <span>🚀</span>
// // //                 <span>Launch Web App</span>
// // //               </button>
// // //             </div>

// // //             <div className="grid grid-cols-2 gap-3">
// // //               <div className="bg-gray-50 rounded-xl p-4 text-center hover:bg-white hover:shadow-sm transition-all">
// // //                 <div className="text-3xl mb-2">🔒</div>
// // //                 <h4 className="font-semibold text-gray-800 text-sm mb-1">Secure</h4>
// // //                 <p className="text-xs text-gray-600">Protected data</p>
// // //               </div>
// // //               <div className="bg-gray-50 rounded-xl p-4 text-center hover:bg-white hover:shadow-sm transition-all">
// // //                 <div className="text-3xl mb-2">💎</div>
// // //                 <h4 className="font-semibold text-gray-800 text-sm mb-1">Premium</h4>
// // //                 <p className="text-xs text-gray-600">Best experience</p>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Features Section */}
// // //         <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl mb-8">
// // //           <div className="text-center mb-8">
// // //             <h2 className="text-3xl font-bold text-gray-800 flex items-center justify-center gap-3">
// // //               <span>✨</span>
// // //               <span>Key Features</span>
// // //             </h2>
// // //           </div>

// // //           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
// // //             {[
// // //               { icon: '🎯', title: 'Attendance', desc: 'Smart tracking system' },
// // //               { icon: '📚', title: 'Courses', desc: 'Course management' },
// // //               { icon: '💬', title: 'Communication', desc: 'Connect everyone' },
// // //               { icon: '📈', title: 'Performance', desc: 'Track progress' }
// // //             ].map((feature, idx) => (
// // //               <div
// // //                 key={idx}
// // //                 className="text-center p-5 bg-gray-50 rounded-xl hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-indigo-200"
// // //               >
// // //                 <div className="text-4xl mb-3">{feature.icon}</div>
// // //                 <h3 className="text-base font-semibold text-gray-800 mb-1">{feature.title}</h3>
// // //                 <p className="text-xs text-gray-600 leading-relaxed">{feature.desc}</p>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>

// // //         {/* Footer */}
// // //         <div className="text-center">
// // //           <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
// // //             <span className="text-white/90 text-sm">Developed by</span>
// // //             <a 
// // //               href="https://orangeqhub.netlify.app/" 
// // //               target="_blank" 
// // //               rel="noopener noreferrer"
// // //               className="font-semibold text-white hover:text-orange-300 transition-colors"
// // //             >
// // //               Krishna
// // //             </a>
// // //             <span className="text-white/70">•</span>
// // //             <a 
// // //               href="https://orangeqhub.netlify.app/" 
// // //               target="_blank" 
// // //               rel="noopener noreferrer"
// // //               className="inline-flex items-center gap-1.5 font-semibold text-orange-300 hover:text-orange-200 transition-colors"
// // //             >
// // //               <span>🟠</span>
// // //               <span>Orange Q Hub</span>
// // //             </a>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <style>{`
// // //         @keyframes blob {
// // //           0%, 100% {
// // //             transform: translate(0px, 0px) scale(1);
// // //           }
// // //           33% {
// // //             transform: translate(30px, -50px) scale(1.1);
// // //           }
// // //           66% {
// // //             transform: translate(-20px, 20px) scale(0.9);
// // //           }
// // //         }

// // //         .animate-blob {
// // //           animation: blob 7s infinite;
// // //         }

// // //         .animation-delay-2000 {
// // //           animation-delay: 2s;
// // //         }

// // //         .animation-delay-4000 {
// // //           animation-delay: 4s;
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // };

// // // export default LandingPage;

// // // src/pages/LandingPage.tsx
// // import { useEffect, useRef } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import QRCode from 'qrcode';

// // const LandingPage = () => {
// //   const navigate = useNavigate();
// //   const qrCodeRef = useRef<HTMLCanvasElement>(null);

// //   useEffect(() => {
// //     // Check if user is already logged in
// //     const token = localStorage.getItem('token');
// //     const role = localStorage.getItem('role');

// //     if (token && role) {
// //       // Redirect to appropriate dashboard based on role
// //       const rolePaths: Record<string, string> = {
// //         admin: '/admin/dashboard',
// //         staff: '/staff/dashboard',
// //         teacher: '/teacher/dashboard',
// //         student: '/student/dashboard',
// //       };
// //       navigate(rolePaths[role] || '/login');
// //     }
// //   }, [navigate]);

// //   useEffect(() => {
// //     // Generate QR code for APK download
// //     if (qrCodeRef.current) {
// //       const apkUrl = `${window.location.origin}/edumanage.apk`;
// //       QRCode.toCanvas(qrCodeRef.current, apkUrl, {
// //         width: 200,
// //         margin: 2,
// //         color: {
// //           dark: '#4f46e5',
// //           light: '#ffffff'
// //         }
// //       });
// //     }
// //   }, []);

// //   const handleLogin = () => {
// //     navigate('/login');
// //   };

// //   return (
// //     <div className="min-h-screen bg-white">
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 text-white overflow-hidden">
// //         <div className="absolute inset-0 opacity-10">
// //           <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
// //           <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-300 rounded-full filter blur-3xl"></div>
// //         </div>
        
// //         <div className="container mx-auto px-6 py-20 md:py-28 relative z-10">
// //           <div className="grid md:grid-cols-2 gap-12 items-center">
// //             <div>
// //               <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
// //                 <span className="text-2xl">🎓</span>
// //                 <span className="font-semibold">EduManage Platform</span>
// //               </div>
// //               <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
// //                 Transform Your Educational Institution
// //               </h1>
// //               <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
// //                 All-in-one management system for modern schools, colleges, and educational organizations
// //               </p>
// //               <div className="flex flex-wrap gap-4">
// //                 <button
// //                   onClick={handleLogin}
// //                   className="bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
// //                 >
// //                   Get Started Free
// //                 </button>
// //                 <button
// //                   onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
// //                   className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/20 transition-all"
// //                 >
// //                   Learn More
// //                 </button>
// //               </div>
// //             </div>

// //             <div className="hidden md:block">
// //               <div className="relative">
// //                 <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
// //                   <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 mb-4">
// //                     <div className="grid grid-cols-3 gap-4 mb-6">
// //                       <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
// //                         <div className="text-3xl mb-2">👨‍🎓</div>
// //                         <div className="text-sm font-semibold">Students</div>
// //                       </div>
// //                       <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
// //                         <div className="text-3xl mb-2">👨‍🏫</div>
// //                         <div className="text-sm font-semibold">Teachers</div>
// //                       </div>
// //                       <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
// //                         <div className="text-3xl mb-2">📊</div>
// //                         <div className="text-sm font-semibold">Analytics</div>
// //                       </div>
// //                     </div>
// //                     <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
// //                       <div className="flex items-center gap-3 mb-3">
// //                         <div className="w-10 h-10 bg-white/30 rounded-full"></div>
// //                         <div className="flex-1 bg-white/30 h-4 rounded"></div>
// //                       </div>
// //                       <div className="space-y-2">
// //                         <div className="bg-white/20 h-3 rounded"></div>
// //                         <div className="bg-white/20 h-3 rounded w-4/5"></div>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Stats Section */}
// //       <section className="py-16 bg-gray-50">
// //         <div className="container mx-auto px-6">
// //           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
// //             <div>
// //               <div className="text-4xl font-bold text-indigo-600 mb-2">500+</div>
// //               <div className="text-gray-600">Institutions</div>
// //             </div>
// //             <div>
// //               <div className="text-4xl font-bold text-indigo-600 mb-2">50K+</div>
// //               <div className="text-gray-600">Active Users</div>
// //             </div>
// //             <div>
// //               <div className="text-4xl font-bold text-indigo-600 mb-2">99.9%</div>
// //               <div className="text-gray-600">Uptime</div>
// //             </div>
// //             <div>
// //               <div className="text-4xl font-bold text-indigo-600 mb-2">24/7</div>
// //               <div className="text-gray-600">Support</div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Section */}
// //       <section id="features" className="py-20">
// //         <div className="container mx-auto px-6">
// //           <div className="text-center mb-16">
// //             <span className="inline-block bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
// //               FEATURES
// //             </span>
// //             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
// //               Everything You Need in One Place
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Powerful tools designed to simplify educational management
// //             </p>
// //           </div>

// //           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 👥
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">User Management</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Manage students, teachers, and staff with role-based access control and detailed profiles
// //               </p>
// //             </div>

// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 📅
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">Attendance Tracking</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Real-time attendance monitoring with automated reports and instant notifications
// //               </p>
// //             </div>

// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 📊
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">Performance Analytics</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Comprehensive dashboards with insights into academic performance and trends
// //               </p>
// //             </div>

// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 📚
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">Course Management</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Organize courses, create timetables, and manage curriculum with ease
// //               </p>
// //             </div>

// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 💬
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">Communication Hub</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Seamless communication between teachers, students, parents, and administrators
// //               </p>
// //             </div>

// //             <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
// //               <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center text-3xl mb-4">
// //                 💳
// //               </div>
// //               <h3 className="text-2xl font-bold text-gray-800 mb-3">Fee Management</h3>
// //               <p className="text-gray-600 leading-relaxed">
// //                 Streamlined fee collection, payment tracking, and automated reminders
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Screenshot Section */}
// //       <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
// //         <div className="container mx-auto px-6">
// //           <div className="max-w-6xl mx-auto">
// //             <div className="text-center mb-12">
// //               <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
// //                 Intuitive & Beautiful Interface
// //               </h2>
// //               <p className="text-xl text-gray-600">
// //                 Designed for ease of use with powerful functionality
// //               </p>
// //             </div>

// //             <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
// //               <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 flex items-center gap-2">
// //                 <div className="flex gap-2">
// //                   <div className="w-3 h-3 rounded-full bg-white/40"></div>
// //                   <div className="w-3 h-3 rounded-full bg-white/40"></div>
// //                   <div className="w-3 h-3 rounded-full bg-white/40"></div>
// //                 </div>
// //                 <div className="flex-1 bg-white/20 rounded px-4 py-2 text-white text-sm font-mono ml-3">
// //                   edumanage.iamkrishna.info
// //                 </div>
// //               </div>
// //               <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-12">
// //                 <div className="grid md:grid-cols-3 gap-6">
// //                   <div className="bg-white rounded-xl p-6 shadow-lg">
// //                     <div className="flex items-center gap-3 mb-4">
// //                       <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-2xl">
// //                         📊
// //                       </div>
// //                       <div>
// //                         <div className="font-semibold text-gray-800">Dashboard</div>
// //                         <div className="text-sm text-gray-500">Overview</div>
// //                       </div>
// //                     </div>
// //                     <div className="space-y-2">
// //                       <div className="bg-indigo-100 h-2 rounded-full"></div>
// //                       <div className="bg-purple-100 h-2 rounded-full w-4/5"></div>
// //                       <div className="bg-pink-100 h-2 rounded-full w-3/5"></div>
// //                     </div>
// //                   </div>
// //                   <div className="bg-white rounded-xl p-6 shadow-lg">
// //                     <div className="flex items-center gap-3 mb-4">
// //                       <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
// //                         👥
// //                       </div>
// //                       <div>
// //                         <div className="font-semibold text-gray-800">Students</div>
// //                         <div className="text-sm text-gray-500">Management</div>
// //                       </div>
// //                     </div>
// //                     <div className="space-y-2">
// //                       <div className="bg-purple-100 h-2 rounded-full"></div>
// //                       <div className="bg-indigo-100 h-2 rounded-full w-5/6"></div>
// //                       <div className="bg-blue-100 h-2 rounded-full w-4/5"></div>
// //                     </div>
// //                   </div>
// //                   <div className="bg-white rounded-xl p-6 shadow-lg">
// //                     <div className="flex items-center gap-3 mb-4">
// //                       <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">
// //                         📈
// //                       </div>
// //                       <div>
// //                         <div className="font-semibold text-gray-800">Analytics</div>
// //                         <div className="text-sm text-gray-500">Reports</div>
// //                       </div>
// //                     </div>
// //                     <div className="space-y-2">
// //                       <div className="bg-pink-100 h-2 rounded-full"></div>
// //                       <div className="bg-purple-100 h-2 rounded-full w-3/4"></div>
// //                       <div className="bg-indigo-100 h-2 rounded-full w-2/3"></div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Download Section */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-6">
// //           <div className="max-w-5xl mx-auto">
// //             <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-2xl overflow-hidden">
// //               <div className="grid md:grid-cols-2 gap-12 p-12 items-center">
// //                 <div className="text-white">
// //                   <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
// //                     MOBILE APP
// //                   </span>
// //                   <h2 className="text-4xl font-bold mb-4">
// //                     Take EduManage Anywhere
// //                   </h2>
// //                   <p className="text-xl text-white/90 mb-8 leading-relaxed">
// //                     Download our mobile app Student/Parent on the go. 
// //                     Available for Android devices.
// //                   </p>
// //                   <div className="flex flex-col sm:flex-row gap-4">
// //                     <a
// //                       href="/edumanage.apk"
// //                       download
// //                       className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
// //                     >
// //                       <span>📱</span>
// //                       <span>Download APK</span>
// //                     </a>
// //                   </div>
// //                 </div>

// //                 <div className="flex justify-center">
// //                   <div className="bg-white p-8 rounded-2xl shadow-xl">
// //                     <p className="text-center text-sm text-gray-600 mb-4 font-semibold">
// //                       Scan QR Code to Download
// //                     </p>
// //                     <canvas ref={qrCodeRef} />
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="py-20 bg-gray-50">
// //         <div className="container mx-auto px-6 text-center">
// //           <div className="max-w-3xl mx-auto">
// //             <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
// //               Ready to Transform Your Institution?
// //             </h2>
// //             <p className="text-xl text-gray-600 mb-10">
// //               Join hundreds of educational institutions already using EduManage
// //             </p>
// //             <button
// //               onClick={handleLogin}
// //               className="bg-indigo-600 text-white px-10 py-5 rounded-xl text-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
// //             >
// //               Start Your Journey Today
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Add Your School Section */}
// // <section className="py-20 bg-indigo-600 text-white">
// //   <div className="container mx-auto px-6 text-center">
// //     <h2 className="text-4xl md:text-5xl font-bold mb-6">
// //       Want to Add Your School?
// //     </h2>
// //     <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
// //       Join hundreds of institutions already using EduManage to streamline management and enhance learning.
// //     </p>
// //     <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
// //       <a 
// //         href="tel:+918143124242" 
// //         className="bg-white text-indigo-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all"
// //       >
// //         📞 +91 81431 24242
// //       </a>
// //       <a 
// //         href="mailto:info@orangeqhub.com" 
// //         className="bg-white text-indigo-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all"
// //       >
// //         ✉️ info@orangeqhub.com
// //       </a>
// //       <a 
// //         href="https://orangeqhub.netlify.app/" 
// //         target="_blank" 
// //         rel="noopener noreferrer"
// //         className="bg-white text-indigo-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all"
// //       >
// //         🌐 Visit Our Website
// //       </a>
// //     </div>
// //     <p className="text-white/90 text-lg">
// //       Let us help you bring your school into the modern era of digital management!
// //     </p>
// //   </div>
// // </section>


// //       {/* Footer */}
// //       <footer className="bg-gray-900 text-white py-12">
// //         <div className="container mx-auto px-6">
// //           <div className="grid md:grid-cols-3 gap-8 mb-8">
// //             <div>
// //               <div className="flex items-center gap-2 text-2xl font-bold mb-4">
// //                 <span>🎓</span>
// //                 <span>EduManage</span>
// //               </div>
// //               <p className="text-gray-400 leading-relaxed">
// //                 Modern education management platform designed to simplify administration 
// //                 and enhance the learning experience.
// //               </p>
// //             </div>

// //             <div>
// //               <h3 className="font-bold text-lg mb-4">Quick Links</h3>
// //               <ul className="space-y-2 text-gray-400">
// //                 <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
// //                 <li><button onClick={handleLogin} className="hover:text-white transition-colors">Login</button></li>
// //                 <li><a href="./edumanage.apk" download className="hover:text-white transition-colors">Download App</a></li>
// //               </ul>
// //             </div>

// //             <div>
// //               <h3 className="font-bold text-lg mb-4">Contact</h3>
// //               <p className="text-gray-400 mb-4">
// //                 Need help? Get in touch with our support team.
// //               </p>
// //               <p className="text-gray-400">
// //                 📧 support@edumanage.com
// //               </p>
// //             </div>
// //           </div>

// //           <div className="border-t border-gray-800 pt-8">
// //             <div className="flex flex-col md:flex-row justify-between items-center gap-4">
// //               <p className="text-gray-400 text-sm">
// //                 © 2024 EduManage. All rights reserved.
// //               </p>
// //               <div className="flex items-center gap-2 text-sm">
// //                 <span className="text-gray-400">Developed by</span>
// //                 <a 
// //                   href="https://orangeqhub.netlify.app/" 
// //                   target="_blank" 
// //                   rel="noopener noreferrer"
// //                   className="text-white font-semibold hover:text-orange-400 transition-colors"
// //                 >
// //                   Krishna
// //                 </a>
// //                 <span className="text-gray-600">•</span>
// //                 <a 
// //                   href="https://orangeqhub.netlify.app/" 
// //                   target="_blank" 
// //                   rel="noopener noreferrer"
// //                   className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 transition-colors font-semibold"
// //                 >
// //                   <span>🟠</span>
// //                   <span>Orange Q Hub</span>
// //                 </a>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default LandingPage;

// import { useEffect, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import QRCode from 'qrcode';

// const LandingPage = () => {
//   const navigate = useNavigate();
//   const qrCodeRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     const role = localStorage.getItem('role');

//     if (token && role) {
//       const rolePaths: Record<string, string> = {
//         admin: '/admin/dashboard',
//         staff: '/staff/dashboard',
//         teacher: '/teacher/dashboard',
//         student: '/student/dashboard',
//       };
//       navigate(rolePaths[role] || '/login');
//     }
//   }, [navigate]);

//   useEffect(() => {
//     if (qrCodeRef.current) {
//       const apkUrl = `${window.location.origin}/Edumanage10.apk`;
//       QRCode.toCanvas(qrCodeRef.current, apkUrl, {
//         width: 200,
//         margin: 2,
//         color: { dark: '#2563eb', light: '#ffffff' } // Indigo dark on white
//       });
//     }
//   }, []);

//   const handleLogin = () => navigate('/login');

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative bg-background
//   bg-[linear-gradient(45deg,hsl(var(--muted-foreground)/0.08)_25%,transparent_25%,transparent_50%,hsl(var(--muted-foreground)/0.08)_50%,hsl(var(--muted-foreground)/0.08)_75%,transparent_75%,transparent)]
//   [background-size:40px_40px] overflow-hidden">
//         <div className="container mx-auto px-6 py-20 md:py-28 relative z-10">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div>
//               <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
//                 <span className="text-2xl">🎓</span>
//                 <span className="font-semibold">EduManage Platform</span>
//               </div>
//               <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
//                 Transform Your Educational Institution
//               </h1>
//               <p className="text-xl md:text-2xl mb-8 leading-relaxed text-gray-700">
//                 All-in-one management system for modern schools, colleges, and educational organizations
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <button
//                   onClick={handleLogin}
//                   className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow"
//                 >
//                   Get Started Free
//                 </button>
//                 <button
//                   onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
//                   className="bg-gray-100 text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-200 transition-all"
//                 >
//                   Learn More
//                 </button>
//               </div>
//             </div>
//             <div className="hidden md:block">
//               <div className="bg-gray-100 rounded-3xl p-8 shadow-lg border border-gray-200">
//                 <div className="grid grid-cols-3 gap-4 mb-6">
//                   <div className="bg-white rounded-lg p-4 shadow-sm text-center">
//                     <div className="text-3xl mb-2">👨‍🎓</div>
//                     <div className="font-semibold">Students</div>
//                   </div>
//                   <div className="bg-white rounded-lg p-4 shadow-sm text-center">
//                     <div className="text-3xl mb-2">👨‍🏫</div>
//                     <div className="font-semibold">Teachers</div>
//                   </div>
//                   <div className="bg-white rounded-lg p-4 shadow-sm text-center">
//                     <div className="text-3xl mb-2">📊</div>
//                     <div className="font-semibold">Analytics</div>
//                   </div>
//                 </div>
//                 <div className="bg-white rounded-xl p-4 shadow-sm">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
//                     <div className="flex-1 h-4 bg-gray-200 rounded"></div>
//                   </div>
//                   <div className="space-y-2">
//                     <div className="h-3 bg-gray-200 rounded"></div>
//                     <div className="h-3 bg-gray-200 rounded w-4/5"></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//             <div>
//               <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
//               <div className="text-gray-600">Institutions</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
//               <div className="text-gray-600">Active Users</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
//               <div className="text-gray-600">Uptime</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
//               <div className="text-gray-600">Support</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-20 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-16">
//             <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
//               FEATURES
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               Everything You Need in One Place
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Powerful tools designed to simplify educational management
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
//             {[
//               { icon: '👥', title: 'User Management', desc: 'Manage students, teachers, and staff with role-based access control and detailed profiles' },
//               { icon: '📅', title: 'Attendance Tracking', desc: 'Real-time attendance monitoring with automated reports and instant notifications' },
//               { icon: '📊', title: 'Performance Analytics', desc: 'Comprehensive dashboards with insights into academic performance and trends' },
//               { icon: '📚', title: 'Course Management', desc: 'Organize courses, create timetables, and manage curriculum with ease' },
//               { icon: '💬', title: 'Communication Hub', desc: 'Seamless communication between teachers, students, parents, and administrators' },
//               { icon: '💳', title: 'Fee Management', desc: 'Streamlined fee collection, payment tracking, and automated reminders' },
//             ].map((feature, i) => (
//               <div key={i} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200">
//                 <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-3xl mb-4">
//                   {feature.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Screenshot Section */}
//       <section className="py-20 bg-gray-100">
//         <div className="container mx-auto px-6">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//               Intuitive & Beautiful Interface
//             </h2>
//             <p className="text-xl text-gray-600">
//               Designed for ease of use with powerful functionality
//             </p>
//           </div>
//           <div className="bg-white rounded-3xl shadow overflow-hidden">
//             <div className="bg-gray-200 p-4 flex items-center gap-2">
//               <div className="flex gap-2">
//                 <div className="w-3 h-3 rounded-full bg-gray-400"></div>
//                 <div className="w-3 h-3 rounded-full bg-gray-400"></div>
//                 <div className="w-3 h-3 rounded-full bg-gray-400"></div>
//               </div>
//               <div className="flex-1 bg-white rounded px-4 py-2 text-gray-800 text-sm font-mono ml-3">
//                 edumanage.iamkrishna.info
//               </div>
//             </div>
//             <div className="bg-gray-50 p-12">
//               <div className="grid md:grid-cols-3 gap-6">
//                 {['Dashboard','Students','Analytics'].map((item,i)=>(
//                   <div key={i} className="bg-white rounded-xl p-6 shadow">
//                     <div className="flex items-center gap-3 mb-4">
//                       <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-2xl">
//                         {i===0?'📊':i===1?'👥':'📈'}
//                       </div>
//                       <div>
//                         <div className="font-semibold text-gray-900">{item}</div>
//                         <div className="text-sm text-gray-500">{item==='Dashboard'?'Overview':item==='Students'?'Management':'Reports'}</div>
//                       </div>
//                     </div>
//                     <div className="space-y-2">
//                       <div className="h-2 bg-gray-200 rounded-full"></div>
//                       <div className="h-2 bg-gray-300 rounded-full w-4/5"></div>
//                       <div className="h-2 bg-gray-400 rounded-full w-3/5"></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Download Section */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="grid md:grid-cols-2 gap-12 p-12 items-center bg-gray-50 rounded-3xl shadow-lg">
//             <div>
//               <span className="inline-block bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold mb-4">
//                 MOBILE APP
//               </span>
//               <h2 className="text-4xl font-bold mb-4 text-gray-900">
//                 Take EduManage Anywhere
//               </h2>
//               <p className="text-xl text-gray-700 mb-8 leading-relaxed">
//                 Download our mobile app Student/Parent on the go. Available for Android devices.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <a href="/Edumanage10.apk" download className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow">
//                   <span>📱</span> <span>Download APK</span>
//                 </a>
//               </div>
//             </div>
//             <div className="flex justify-center">
//               <div className="bg-white p-8 rounded-2xl shadow-lg">
//                 <p className="text-center text-sm text-gray-600 mb-4 font-semibold">
//                   Scan QR Code to Download
//                 </p>
//                 <canvas ref={qrCodeRef} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gray-50 text-center">
//         <div className="container mx-auto px-6 max-w-3xl">
//           <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
//             Ready to Transform Your Institution?
//           </h2>
//           <p className="text-xl text-gray-700 mb-10">
//             Join hundreds of educational institutions already using EduManage
//           </p>
//           <button onClick={handleLogin} className="bg-blue-600 text-white px-10 py-5 rounded-xl text-xl font-semibold hover:bg-blue-700 transition-all shadow">
//             Start Your Journey Today
//           </button>
//         </div>
//       </section>

//       {/* Add Your School Section */}
//       <section className="py-20 bg-blue-50 text-center">
//         <div className="container mx-auto px-6">
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
//             Want to Add Your School?
//           </h2>
//           <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-700">
//             Join hundreds of institutions already using EduManage to streamline management and enhance learning.
//           </p>
//           <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
//             <a href="tel:+918143124242" className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
//               📞 +91 81431 24242
//             </a>
//             <a href="mailto:info@orangeqhub.com" className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
//               ✉️ info@orangeqhub.com
//             </a>
//             <a href="https://orangeqhub.netlify.app/" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
//               🌐 Visit Our Website
//             </a>
//           </div>
//           <p className="text-gray-700 text-lg">
//             Let us help you bring your school into the modern era of digital management!
//           </p>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-100 text-gray-700 py-12">
//         <div className="container mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-8 mb-8">
//             <div>
//               <div className="flex items-center gap-2 text-2xl font-bold mb-4 text-gray-900">
//                 <span>🎓</span>
//                 <span>EduManage</span>
//               </div>
//               <p className="leading-relaxed">
//                 Modern education management platform designed to simplify administration and enhance the learning experience.
//               </p>
//             </div>
//             <div>
//               <h3 className="font-bold text-lg mb-4">Quick Links</h3>
//               <ul className="space-y-2">
//                 <li><a href="#features" className="hover:text-gray-900 transition-colors">Features</a></li>
//                 <li><button onClick={handleLogin} className="hover:text-gray-900 transition-colors">Login</button></li>
//                 <li><a href="./edumanage.apk" download className="hover:text-gray-900 transition-colors">Download App</a></li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold text-lg mb-4">Contact</h3>
//               <p className="mb-4">Need help? Get in touch with our support team.</p>
//               <p>📧 support@edumanage.com</p>
//             </div>
//           </div>

//           <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
//             <p>© 2024 EduManage. All rights reserved.</p>
//             <div className="flex items-center gap-2">
//               <span>Developed by</span>
//               <a href="https://orangeqhub.netlify.app/" target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blue-600">
//                 Krishna
//               </a>
//               <span>•</span>
//               <a href="https://orangeqhub.netlify.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-600 font-semibold hover:text-blue-500">
//                 <span>🟠</span>
//                 <span>Orange Q Hub</span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;


import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import QRCode from "qrcode";

const LandingPage = () => {
  const navigate = useNavigate();
  const qrCodeRef = useRef<HTMLCanvasElement>(null);

  // ✅ Prevent double taps
  const [navigating, setNavigating] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // ✅ helper for heavy text (your requested style)
  const truncateText = (text: any, len = 10) => {
    if (!text) return "";
    const str = String(text);
    return str.length > len ? str.substring(0, len) + "..." : str;
  };

  const apkUrl = useMemo(() => {
    return `${window.location.origin}/Edumanage10.apk`;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role) {
      const rolePaths: Record<string, string> = {
        admin: "/admin/dashboard",
        staff: "/staff/dashboard",
        teacher: "/teacher/dashboard",
        student: "/student/dashboard",
      };

      navigate(rolePaths[role] || "/login");
    }
  }, [navigate]);

  useEffect(() => {
    let cancelled = false;

    const generateQR = async () => {
      try {
        if (!qrCodeRef.current) return;

        await QRCode.toCanvas(qrCodeRef.current, apkUrl, {
          width: 200,
          margin: 2,
          color: { dark: "#2563eb", light: "#ffffff" },
        });

        if (cancelled) return;
      } catch (e) {
        console.error("QR generation failed:", e);
      }
    };

    generateQR();

    return () => {
      cancelled = true;
    };
  }, [apkUrl]);

  const handleLogin = () => {
    if (navigating) return;
    setNavigating(true);
    navigate("/login");
    setTimeout(() => setNavigating(false), 800);
  };

  const handleLearnMore = () => {
    if (navigating) return;
    setNavigating(true);

    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => setNavigating(false), 600);
  };

  const handleDownload = () => {
    if (downloading) return;
    setDownloading(true);

    // Just to prevent double clicks (download happens via <a>)
    setTimeout(() => setDownloading(false), 1200);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative bg-background
        bg-[linear-gradient(45deg,hsl(var(--muted-foreground)/0.08)_25%,transparent_25%,transparent_50%,hsl(var(--muted-foreground)/0.08)_50%,hsl(var(--muted-foreground)/0.08)_75%,transparent_75%,transparent)]
        [background-size:40px_40px] overflow-hidden"
      >
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-28 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-6">
                <span className="text-2xl">🎓</span>
                <span className="font-semibold">
                  {truncateText("EduManage Platform", 25)}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight">
                Transform Your Educational Institution
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl mb-8 leading-relaxed text-gray-700">
                All-in-one management system for modern schools, colleges, and
                educational organizations
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <button
                  onClick={handleLogin}
                  disabled={navigating}
                  className="bg-blue-600 text-white px-7 py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-blue-700 transition-all shadow disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {navigating ? "Opening..." : "Get Started Free"}
                </button>

                <button
                  onClick={handleLearnMore}
                  disabled={navigating}
                  className="bg-gray-100 text-gray-900 px-7 py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-gray-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Right side preview card */}
            <div className="hidden md:block">
              <div className="bg-gray-100 rounded-3xl p-8 shadow-lg border border-gray-200">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                    <div className="text-3xl mb-2">👨‍🎓</div>
                    <div className="font-semibold">Students</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                    <div className="text-3xl mb-2">👨‍🏫</div>
                    <div className="font-semibold">Teachers</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm text-center">
                    <div className="text-3xl mb-2">📊</div>
                    <div className="font-semibold">Analytics</div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                  </div>
                </div>
              </div>
            </div>
            {/* End preview */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-12 sm:gap-16 text-center">
            {[
              // { value: "500+", label: "Institutions" },
              // { value: "50K+", label: "Active Users" },
              { value: "99.9%", label: "Uptime" },
              { value: "24/7", label: "Support" },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl bg-white border p-5 shadow-sm">
                <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">
                  {s.value}
                </div>
                <div className="text-gray-600 text-sm sm:text-base">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              FEATURES
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need in One Place
            </h2>
            <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful tools designed to simplify educational management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16">
            {[
              {
                icon: "👥",
                title: "User Management",
                desc: "Manage students, teachers, and staff with role-based access control and detailed profiles",
              },
              {
                icon: "📅",
                title: "Attendance Tracking",
                desc: "Real-time attendance monitoring with automated reports and instant notifications",
              },
              {
                icon: "📊",
                title: "Performance Analytics",
                desc: "Comprehensive dashboards with insights into academic performance and trends",
              },
              {
                icon: "📚",
                title: "Course Management",
                desc: "Organize courses, create timetables, and manage curriculum with ease",
              },
              {
                icon: "💬",
                title: "Communication Hub",
                desc: "Seamless communication between teachers, students, parents, and administrators",
              },
              {
                icon: "💳",
                title: "Fee Management",
                desc: "Streamlined fee collection, payment tracking, and automated reminders",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white p-7 sm:p-8 rounded-2xl shadow hover:shadow-lg transition-all border border-gray-200"
              >
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center text-3xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Section */}
      <section className="py-16 sm:py-20 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Intuitive & Beautiful Interface
            </h2>
            <p className="text-base sm:text-xl text-gray-600">
              Designed for ease of use with powerful functionality
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow overflow-hidden">
            <div className="bg-gray-200 p-4 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              </div>

              <div className="flex-1 bg-white rounded px-4 py-2 text-gray-800 text-xs sm:text-sm font-mono ml-3 truncate">
                edumanage.iamkrishna.info
              </div>
            </div>

            <div className="bg-gray-50 p-6 sm:p-12">
              <div className="grid md:grid-cols-3 gap-6">
                {["Dashboard", "Students", "Analytics"].map((item, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 shadow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-2xl">
                        {i === 0 ? "📊" : i === 1 ? "👥" : "📈"}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate">
                          {item}
                        </div>
                        <div className="text-sm text-gray-500 truncate">
                          {item === "Dashboard"
                            ? "Overview"
                            : item === "Students"
                            ? "Management"
                            : "Reports"}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="h-2 bg-gray-200 rounded-full"></div>
                      <div className="h-2 bg-gray-300 rounded-full w-4/5"></div>
                      <div className="h-2 bg-gray-400 rounded-full w-3/5"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-12 p-6 sm:p-12 items-center bg-gray-50 rounded-3xl shadow-lg">
            <div>
              <span className="inline-block bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                MOBILE APP
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">
                Take EduManage Anywhere
              </h2>
              <p className="text-base sm:text-xl text-gray-700 mb-8 leading-relaxed">
                Download our mobile app Student/Parent on the go. Available for
                Android devices.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/Edumanage10.apk"
                  download
                  onClick={handleDownload}
                  className={`inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow ${
                    downloading ? "opacity-60 pointer-events-none" : ""
                  }`}
                >
                  <span>📱</span>
                  <span>{downloading ? "Starting..." : "Download APK"}</span>
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-sm">
                <p className="text-center text-sm text-gray-600 mb-4 font-semibold">
                  Scan QR Code to Download
                </p>
                <div className="flex justify-center">
                  <canvas ref={qrCodeRef} />
                </div>
                <p className="text-center text-xs text-gray-500 mt-4 break-all">
                  {apkUrl}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-base sm:text-xl text-gray-700 mb-10">
            Join hundreds of educational institutions already using EduManage
          </p>
          <button
            onClick={handleLogin}
            disabled={navigating}
            className="bg-blue-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl text-lg sm:text-xl font-semibold hover:bg-blue-700 transition-all shadow disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {navigating ? "Opening..." : "Start Your Journey Today"}
          </button>
        </div>
      </section>

      {/* Add Your School Section */}
      <section className="py-16 sm:py-20 bg-blue-50 text-center">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Want to Add Your School?
          </h2>

          <p className="text-base sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-700">
            Join hundreds of institutions already using EduManage to streamline
            management and enhance learning.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 sm:gap-6 mb-8">
            <a
              href="tel:+918143124242"
              className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all w-full md:w-auto"
            >
              📞 +91 81431 24242
            </a>

            <a
              href="mailto:info@orangeqhub.com"
              className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all w-full md:w-auto"
            >
              ✉️ info@orangeqhub.com
            </a>

            <a
              href="https://orangeqhub.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-6 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all w-full md:w-auto"
            >
              🌐 Visit Our Website
            </a>
          </div>

          <p className="text-gray-700 text-sm sm:text-lg">
            Let us help you bring your school into the modern era of digital
            management!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 text-2xl font-bold mb-4 text-gray-900">
                <span>🎓</span>
                <span>EduManage</span>
              </div>
              <p className="leading-relaxed text-sm sm:text-base">
                Modern education management platform designed to simplify
                administration and enhance the learning experience.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#features"
                    className="hover:text-gray-900 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <button
                    onClick={handleLogin}
                    disabled={navigating}
                    className="hover:text-gray-900 transition-colors disabled:opacity-60"
                  >
                    Login
                  </button>
                </li>
                <li>
                  <a
                    href="/Edumanage10.apk"
                    download
                    className="hover:text-gray-900 transition-colors"
                  >
                    Download App
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <p className="mb-4 text-sm sm:text-base">
                Need help? Get in touch with our support team.
              </p>
              <p className="text-sm sm:text-base">📧 support@edumanage.com</p>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2024 EduManage. All rights reserved.</p>

            <div className="flex flex-wrap items-center justify-center gap-2 text-center">
              <span>Developed by</span>
              <a
                href="https://orangeqhub.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-blue-600"
              >
                Krishna
              </a>
              <span>•</span>
              <a
                href="https://orangeqhub.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-blue-600 font-semibold hover:text-blue-500"
              >
                <span>🟠</span>
                <span>Orange Q Hub</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
