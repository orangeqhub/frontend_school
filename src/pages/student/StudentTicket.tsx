// // import React, { useState, useEffect } from "react";
// // import io from "socket.io-client";
// // import {
// //   Send,
// //   Clock,
// //   CheckCircle,
// //   AlertCircle,
// //   MessageSquare,
// // } from "lucide-react";
// // import axios from "axios";
// // import api from "@/api/api";

// // const socket = io("https://backend-node-8fmk.onrender.com");

// // const StudenTicket = () => {
// //   const [studentId] = useState(localStorage.getItem("studentId"));
// //   const [tickets, setTickets] = useState([]);
// //   const [selectedTicket, setSelectedTicket] = useState(null);
// //   const [messages, setMessages] = useState([]);
// //   const [newMessage, setNewMessage] = useState("");

// //   useEffect(() => {
// //     socket.emit("user_connected", { userId: studentId, userType: "student" });
// //     fetchTickets();

// //     socket.on("receive_message", (data) => {
// //       if (selectedTicket && data.ticketId === selectedTicket._id) {
// //         setMessages((prev) => [...prev, data]);
// //       }
// //     });

// //     socket.on("ticket_status_changed", (data) => {
// //       fetchTickets();
// //       if (selectedTicket && data._id === selectedTicket._id) {
// //         setSelectedTicket(data);
// //       }
// //     });

// //     return () => {
// //       socket.off("receive_message");
// //       socket.off("ticket_status_changed");
// //     };
// //   }, [selectedTicket]);

// //   const fetchTickets = async () => {
// //     try {
// //       const res = await api.get(`/tickets/student/${studentId}`);
// //       const data = await res.data;
// //       setTickets(data);
// //     } catch (error) {
// //       console.error("Error fetching tickets:", error);
// //     }
// //   };

// //   const openTicket = async (ticket) => {
// //     setSelectedTicket(ticket);
// //     socket.emit("join_ticket", ticket._id);

// //     try {
// //       const res = await api.get(`/messages/ticket/${ticket._id}`);
// //       const data = await res.data;
// //       if (data.success) setMessages(data.messages);
// //     } catch (error) {
// //       console.error("Error fetching messages:", error);
// //     }
// //   };

// //   const sendMessage = async () => {
// //     if (!newMessage.trim()) return;

// //     const messageData = {
// //       ticketId: selectedTicket._id,
// //       senderId: studentId,
// //       senderType: "student",
// //       message: newMessage,
// //     };

// //     socket.emit("send_message", messageData);

// //     try {
// //       await api.post("/messages", messageData, {
// //         headers: { "Content-Type": "application/json" },
// //       });
// //     } catch (error) {
// //       console.error("Error saving message:", error);
// //     }

// //     setNewMessage("");
// //   };

// //   const getStatusIcon = (status) => {
// //     if (status === "closed")
// //       return <CheckCircle className="w-4 h-4 text-green-500" />;
// //     if (status === "in-progress")
// //       return <Clock className="w-4 h-4 text-blue-500" />;
// //     return <AlertCircle className="w-4 h-4 text-yellow-500" />;
// //   };

// //   const getStatusColor = (status) => {
// //     if (status === "closed") return "bg-green-100 text-green-700";
// //     if (status === "in-progress") return "bg-blue-100 text-blue-700";
// //     return "bg-yellow-100 text-yellow-700";
// //   };

// //   const getPriorityColor = (priority) => {
// //     if (priority === "high") return "bg-red-100 text-red-700 border-red-300";
// //     if (priority === "medium")
// //       return "bg-yellow-100 text-yellow-700 border-yellow-300";
// //     return "bg-green-100 text-green-700 border-green-300";
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-100">
// //       <div className="bg-purple-600 text-white p-4 shadow-lg">
// //         <h1 className="text-2xl font-bold">Student Dashboard</h1>
// //         <p className="text-purple-100">Student ID: {studentId}</p>
// //       </div>

// //       <div className="container mx-auto p-4">
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
// //           <div className="lg:col-span-1">
// //             <div className="bg-white rounded-lg shadow p-4">
// //               <div className="flex items-center gap-2 mb-4">
// //                 <MessageSquare className="w-6 h-6 text-purple-600" />
// //                 <h2 className="text-xl font-semibold">My Tickets</h2>
// //               </div>

// //               {tickets.length === 0 ? (
// //                 <div className="text-center py-8 text-gray-500">
// //                   <p>No tickets yet</p>
// //                   <p className="text-sm mt-2">
// //                     Your teacher will create tickets for you
// //                   </p>
// //                 </div>
// //               ) : (
// //                 <div className="space-y-2 max-h-96 overflow-y-auto">
// //                   {tickets.map((ticket) => (
// //                     <div
// //                       key={ticket._id}
// //                       onClick={() => openTicket(ticket)}
// //                       className={`p-3 border-2 rounded-lg cursor-pointer hover:shadow-md transition-all ${
// //                         selectedTicket?._id === ticket._id
// //                           ? "border-purple-500 bg-purple-50"
// //                           : getPriorityColor(ticket.priority)
// //                       }`}
// //                     >
// //                       <div className="flex items-center justify-between mb-2">
// //                         <span className="font-semibold text-sm">
// //                           {ticket.title}
// //                         </span>
// //                         {getStatusIcon(ticket.status)}
// //                       </div>

// //                       <div className="space-y-1">
// //                         <div className="flex items-center justify-between">
// //                           <span className="text-xs text-gray-600 font-medium">
// //                             {ticket.topic}
// //                           </span>
// //                           <span
// //                             className={`text-xs px-2 py-1 rounded ${getStatusColor(
// //                               ticket.status
// //                             )}`}
// //                           >
// //                             {ticket.status}
// //                           </span>
// //                         </div>

// //                         <p className="text-xs text-gray-500 line-clamp-2">
// //                           {ticket.description}
// //                         </p>

// //                         <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
// //                           <span>Teacher: {ticket.teacherId}</span>
// //                           <span
// //                             className={`px-2 py-0.5 rounded font-medium ${
// //                               ticket.priority === "high"
// //                                 ? "bg-red-200 text-red-700"
// //                                 : ticket.priority === "medium"
// //                                 ? "bg-yellow-200 text-yellow-700"
// //                                 : "bg-green-200 text-green-700"
// //                             }`}
// //                           >
// //                             {ticket.priority}
// //                           </span>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="lg:col-span-2">
// //             {selectedTicket ? (
// //               <div className="bg-white rounded-lg shadow h-full flex flex-col">
// //                 <div className="p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50">
// //                   <div className="flex items-start justify-between">
// //                     <div className="flex-1">
// //                       <h2 className="text-xl font-semibold text-gray-800">
// //                         {selectedTicket.title}
// //                       </h2>
// //                       <p className="text-sm text-gray-600 mt-1">
// //                         {selectedTicket.topic}
// //                       </p>
// //                       <p className="text-sm text-gray-700 mt-2 bg-white p-2 rounded border">
// //                         {selectedTicket.description}
// //                       </p>
// //                     </div>
// //                     <span
// //                       className={`ml-4 px-3 py-2 rounded text-sm font-medium whitespace-nowrap ${getStatusColor(
// //                         selectedTicket.status
// //                       )}`}
// //                     >
// //                       {selectedTicket.status}
// //                     </span>
// //                   </div>

// //                   <div className="flex items-center gap-4 mt-3 text-xs text-gray-600">
// //                     <span>
// //                       Created:{" "}
// //                       {new Date(selectedTicket.createdAt).toLocaleDateString()}
// //                     </span>
// //                     <span
// //                       className={`px-2 py-1 rounded ${getPriorityColor(
// //                         selectedTicket.priority
// //                       )}`}
// //                     >
// //                       Priority: {selectedTicket.priority}
// //                     </span>
// //                   </div>
// //                 </div>

// //                 <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
// //                   {messages.length === 0 ? (
// //                     <div className="flex items-center justify-center h-full text-gray-500">
// //                       <div className="text-center">
// //                         <MessageSquare className="w-12 h-12 mx-auto mb-2 text-gray-400" />
// //                         <p>No messages yet</p>
// //                         <p className="text-sm mt-1">
// //                           Start the conversation with your teacher
// //                         </p>
// //                       </div>
// //                     </div>
// //                   ) : (
// //                     messages.map((msg, idx) => (
// //                       <div
// //                         key={idx}
// //                         className={`flex ${
// //                           msg.senderType === "student"
// //                             ? "justify-end"
// //                             : "justify-start"
// //                         }`}
// //                       >
// //                         <div
// //                           className={`max-w-xs px-4 py-2 rounded-lg shadow ${
// //                             msg.senderType === "student"
// //                               ? "bg-purple-600 text-white"
// //                               : "bg-white text-gray-900 border border-gray-200"
// //                           }`}
// //                         >
// //                           <div className="flex items-center gap-2 mb-1">
// //                             <span className="text-xs font-semibold opacity-75">
// //                               {msg.senderType === "student" ? "You" : "Teacher"}
// //                             </span>
// //                           </div>
// //                           <p className="text-sm">{msg.message}</p>
// //                           <p
// //                             className={`text-xs mt-1 ${
// //                               msg.senderType === "student"
// //                                 ? "opacity-75"
// //                                 : "text-gray-500"
// //                             }`}
// //                           >
// //                             {new Date(msg.createdAt).toLocaleTimeString()}
// //                           </p>
// //                         </div>
// //                       </div>
// //                     ))
// //                   )}
// //                 </div>

// //                 {selectedTicket.status !== "closed" ? (
// //                   <div className="p-4 border-t bg-white flex gap-2">
// //                     <input
// //                       type="text"
// //                       value={newMessage}
// //                       onChange={(e) => setNewMessage(e.target.value)}
// //                       onKeyPress={(e) => e.key === "Enter" && sendMessage()}
// //                       placeholder="Type your message..."
// //                       className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
// //                     />
// //                     <button
// //                       onClick={sendMessage}
// //                       className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 transition-colors"
// //                     >
// //                       <Send className="w-5 h-5" />
// //                     </button>
// //                   </div>
// //                 ) : (
// //                   <div className="p-4 border-t bg-gray-50 text-center text-gray-500">
// //                     <p className="text-sm">
// //                       This ticket has been closed by your teacher
// //                     </p>
// //                   </div>
// //                 )}
// //               </div>
// //             ) : (
// //               <div className="bg-white rounded-lg shadow h-full flex items-center justify-center">
// //                 <div className="text-center text-gray-500">
// //                   <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
// //                   <p className="text-lg">
// //                     Select a ticket to view conversation
// //                   </p>
// //                   <p className="text-sm mt-2">
// //                     Choose from your tickets on the left
// //                   </p>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default StudenTicket;


// // import React, { useState, useEffect } from "react";
// // import io from "socket.io-client";
// // import {
// //   Send,
// //   Clock,
// //   CheckCircle,
// //   AlertCircle,
// //   MessageSquare,
// // } from "lucide-react";
// // import api from "@/api/api";

// // const socket = io("https://backend-node-8fmk.onrender.com");

// // const StudenTicket = () => {
// //   const [studentId] = useState(localStorage.getItem("studentId"));
// //   const [tickets, setTickets] = useState([]);
// //   const [selectedTicket, setSelectedTicket] = useState(null);
// //   const [messages, setMessages] = useState([]);
// //   const [newMessage, setNewMessage] = useState("");

// //   useEffect(() => {
// //     socket.emit("user_connected", { userId: studentId, userType: "student" });

// //     fetchTickets();

// //     socket.on("receive_message", (data) => {
// //       if (selectedTicket && data.ticketId === selectedTicket._id) {
// //         setMessages((prev) => [...prev, data]);
// //       }
// //     });

// //     socket.on("ticket_status_changed", (data) => {
// //       fetchTickets();
// //       if (selectedTicket && data._id === selectedTicket._id) {
// //         setSelectedTicket(data);
// //       }
// //     });

// //     return () => {
// //       socket.off("receive_message");
// //       socket.off("ticket_status_changed");
// //     };
// //   }, [selectedTicket]);

// //   const fetchTickets = async () => {
// //     const res = await api.get(`/tickets/student/${studentId}`);
// //     setTickets(res.data || []);
// //   };

// //   const openTicket = async (ticket) => {
// //     setSelectedTicket(ticket);
// //     socket.emit("join_ticket", ticket._id);

// //     const res = await api.get(`/messages/ticket/${ticket._id}`);
// //     setMessages(res.data || []);
// //   };

// //   const sendMessage = async () => {
// //     if (!newMessage.trim()) return;

// //     const data = {
// //       ticketId: selectedTicket._id,
// //       senderId: studentId,
// //       senderType: "student",
// //       message: newMessage,
// //     };

// //     socket.emit("send_message", data);
// //     await api.post("/messages", data);

// //     setNewMessage("");
// //   };

// //   const getStatusIcon = (s) =>
// //     s === "closed" ? (
// //       <CheckCircle className="w-4 h-4 text-green-500" />
// //     ) : s === "in-progress" ? (
// //       <Clock className="w-4 h-4 text-blue-500" />
// //     ) : (
// //       <AlertCircle className="w-4 h-4 text-yellow-500" />
// //     );

// //   const getStatusColor = (s) =>
// //     s === "closed"
// //       ? "bg-green-100 text-green-700"
// //       : s === "in-progress"
// //       ? "bg-blue-100 text-blue-700"
// //       : "bg-yellow-100 text-yellow-700";

// //   const getPriorityColor = (p) =>
// //     p === "high"
// //       ? "bg-red-100 text-red-700"
// //       : p === "medium"
// //       ? "bg-yellow-100 text-yellow-700"
// //       : "bg-green-100 text-green-700";

// //   // =============================
// //   // UI
// //   // =============================
// //   return (
// //     <div className="p-6 space-y-6">
// //       <div>
// //         <h1 className="text-3xl font-bold font-heading">Support Tickets</h1>
// //         <p className="text-muted-foreground">
// //           Chat with your teachers regarding your concerns
// //         </p>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

// //         {/* LEFT PANEL */}
// //         <div className="space-y-4">
// //           <div className="bg-white border rounded-lg shadow-sm p-4">
// //             <div className="flex items-center gap-2 mb-4">
// //               <MessageSquare className="w-5 h-5 text-primary" />
// //               <h2 className="font-semibold text-lg">My Tickets</h2>
// //             </div>

// //             {tickets.length === 0 ? (
// //               <div className="text-center py-10 text-muted-foreground">
// //                 <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-60" />
// //                 <p>No tickets found</p>
// //               </div>
// //             ) : (
// //               <div className="space-y-2 max-h-[70vh] overflow-y-auto">
// //                 {tickets.map((ticket) => (
// //                   <div
// //                     key={ticket._id}
// //                     onClick={() => openTicket(ticket)}
// //                     className={`p-3 border rounded-lg cursor-pointer transition ${
// //                       selectedTicket?._id === ticket._id
// //                         ? "bg-primary/10 border-primary"
// //                         : "hover:bg-muted/40"
// //                     }`}
// //                   >
// //                     <div className="flex justify-between">
// //                       <span className="font-medium text-sm">
// //                         {ticket.title}
// //                       </span>
// //                       {getStatusIcon(ticket.status)}
// //                     </div>

// //                     <p className="text-xs text-muted-foreground">
// //                       {ticket.topic}
// //                     </p>

// //                     <div className="flex justify-between mt-2">
// //                       <span
// //                         className={`px-2 py-1 rounded text-xs ${getStatusColor(
// //                           ticket.status
// //                         )}`}
// //                       >
// //                         {ticket.status}
// //                       </span>

// //                       <span
// //                         className={`px-2 py-1 rounded text-xs ${getPriorityColor(
// //                           ticket.priority
// //                         )}`}
// //                       >
// //                         {ticket.priority}
// //                       </span>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {/* RIGHT PANEL */}
// //         <div className="lg:col-span-2">
// //           {selectedTicket ? (
// //             <div className="bg-white border rounded-lg shadow-sm flex flex-col h-[80vh]">
// //               <div className="p-4 border-b flex justify-between">
// //                 <div>
// //                   <h2 className="font-semibold text-lg">
// //                     {selectedTicket.title}
// //                   </h2>
// //                   <p className="text-sm text-muted-foreground">
// //                     {selectedTicket.topic}
// //                   </p>
// //                 </div>

// //                 <span
// //                   className={`px-3 py-2 rounded text-sm ${getStatusColor(
// //                     selectedTicket.status
// //                   )}`}
// //                 >
// //                   {selectedTicket.status}
// //                 </span>
// //               </div>

// //               {/* MESSAGES */}
// //               <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-gray-50">
// //                 {messages.length === 0 ? (
// //                   <div className="text-center text-muted-foreground pt-20">
// //                     <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-50" />
// //                     No messages yet
// //                   </div>
// //                 ) : (
// //                   messages.map((msg, idx) => (
// //                     <div
// //                       key={idx}
// //                       className={`flex ${
// //                         msg.senderType === "student"
// //                           ? "justify-end"
// //                           : "justify-start"
// //                       }`}
// //                     >
// //                       <div
// //                         className={`px-4 py-2 rounded-lg shadow ${
// //                           msg.senderType === "student"
// //                             ? "bg-primary text-white"
// //                             : "bg-white border"
// //                         }`}
// //                       >
// //                         <p className="text-sm">{msg.message}</p>
// //                         <p
// //                           className={`text-xs mt-1 ${
// //                             msg.senderType === "student"
// //                               ? "opacity-80"
// //                               : "text-muted-foreground"
// //                           }`}
// //                         >
// //                           {new Date(msg.createdAt).toLocaleTimeString()}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   ))
// //                 )}
// //               </div>

// //               {/* INPUT */}
// //               {selectedTicket.status !== "closed" ? (
// //                 <div className="p-4 border-t flex gap-2">
// //                   <input
// //                     className="border p-2 rounded flex-1 focus:outline-none"
// //                     value={newMessage}
// //                     onChange={(e) => setNewMessage(e.target.value)}
// //                     onKeyDown={(e) => e.key === "Enter" && sendMessage()}
// //                     placeholder="Type your message…"
// //                   />
// //                   <button
// //                     onClick={sendMessage}
// //                     className="bg-primary text-white px-4 py-2 rounded"
// //                   >
// //                     <Send className="w-4 h-4" />
// //                   </button>
// //                 </div>
// //               ) : (
// //                 <div className="text-center text-muted-foreground p-4 border-t">
// //                   Ticket Closed
// //                 </div>
// //               )}
// //             </div>
// //           ) : (
// //             <div className="bg-white border rounded-lg shadow-sm h-[80vh] flex items-center justify-center">
// //               <p className="text-muted-foreground">
// //                 Select a ticket to view messages
// //               </p>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default StudenTicket;

// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import { Send, Clock, CheckCircle, AlertCircle, MessageSquare } from "lucide-react";
// import api from "@/api/api";
// import { v4 as uuidv4 } from 'uuid';

// const socket = io("https://backend-node-8fmk.onrender.com");

// const StudenTicket = () => {
//   const [studentId] = useState(localStorage.getItem("studentId"));
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");

//   useEffect(() => {
//     socket.emit("user_connected", { userId: studentId, userType: "student" });

//     fetchTickets();

//     socket.on("receive_message", (data) => {
//       if (selectedTicket && data.ticketId === selectedTicket._id) {
//         console.log(data)
//         setMessages(prev => {
//           if (prev.some(m => m.clientId === data.clientId)) return prev;
//           return [...prev, data];
//         });
//       }
//     });

//     socket.on("ticket_status_changed", (data) => {
//       fetchTickets();
//       if (selectedTicket && data._id === selectedTicket._id) {
//         setSelectedTicket(data);
//       }
//     });

//     return () => {
//       socket.off("receive_message");
//       socket.off("ticket_status_changed");
//     };
//   }, [selectedTicket]);

//   const fetchTickets = async () => {
//     const res = await api.get(`/tickets/student/${studentId}`);
//     setTickets(res.data || []);
//   };

//   const openTicket = async (ticket) => {
//     setSelectedTicket(ticket);
//     socket.emit("join_ticket", ticket._id);

//     const res = await api.get(`/messages/ticket/${ticket._id}`);
//     setMessages(res.data || []);
//   };

//   const sendMessage = async () => {
//     if (!newMessage.trim()) return;
//   const clientId = uuidv4();

//     const data = {
//       ticketId: selectedTicket._id,
//       senderId: studentId,
//       senderType: "student",
//       message: newMessage,
//       timestamp:new Date(),
//       clientId
//     };

//     socket.emit("send_message", data);
//     await api.post("/messages", data);

//     setNewMessage("");
//   };

//   const getStatusIcon = (s) =>
//     s === "closed" ? (
//       <CheckCircle className="w-4 h-4 text-green-500" />
//     ) : s === "in-progress" ? (
//       <Clock className="w-4 h-4 text-blue-500" />
//     ) : (
//       <AlertCircle className="w-4 h-4 text-yellow-500" />
//     );

//   const getStatusColor = (s) =>
//     s === "closed"
//       ? "bg-green-100 text-green-700"
//       : s === "in-progress"
//       ? "bg-blue-100 text-blue-700"
//       : "bg-yellow-100 text-yellow-700";

//   const getPriorityColor = (p) =>
//     p === "high"
//       ? "bg-red-100 text-red-700"
//       : p === "medium"
//       ? "bg-yellow-100 text-yellow-700"
//       : "bg-green-100 text-green-700";

//   // =============================
//   // UI
//   // =============================
//   return (
//     <div className="p-4 sm:p-6 space-y-6">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-2xl sm:text-3xl font-bold font-heading">
//           Support Tickets
//         </h1>
//         <p className="text-muted-foreground text-sm sm:text-base">
//           Chat with your teachers regarding your concerns
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">

//         {/* LEFT PANEL */}
//         <div className="space-y-4">
//           <div className="bg-white border rounded-lg shadow-sm p-3 sm:p-4">
//             <div className="flex items-center gap-2 mb-3 sm:mb-4">
//               <MessageSquare className="w-5 h-5 text-primary" />
//               <h2 className="font-semibold text-base sm:text-lg">
//                 My Tickets
//               </h2>
//             </div>

//             {tickets.length === 0 ? (
//               <div className="text-center py-10 text-muted-foreground">
//                 <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-60" />
//                 <p>No tickets found</p>
//               </div>
//             ) : (
//               <div className="space-y-2 max-h-[60vh] lg:max-h-[70vh] overflow-y-auto">
//                 {tickets.map((ticket) => (
//                   <div
//                     key={ticket._id}
//                     onClick={() => openTicket(ticket)}
//                     className={`p-3 border rounded-lg cursor-pointer transition ${
//                       selectedTicket?._id === ticket._id
//                         ? "bg-primary/10 border-primary"
//                         : "hover:bg-muted/40"
//                     }`}
//                   >
//                     <div className="flex justify-between">
//                       <span className="font-medium text-sm sm:text-base">
//                         {ticket.title}{"("+ticket.teacherName+")"}
//                       </span>
//                       {getStatusIcon(ticket.status)}
//                     </div>

//                     <p className="text-xs sm:text-sm text-muted-foreground">
//                       {ticket.topic}
//                     </p>

//                     <div className="flex justify-between mt-2">
//                       <span
//                         className={`px-2 py-1 rounded text-xs sm:text-sm ${getStatusColor(
//                           ticket.status
//                         )}`}
//                       >
//                         {ticket.status}
//                       </span>

//                       <span
//                         className={`px-2 py-1 rounded text-xs sm:text-sm ${getPriorityColor(
//                           ticket.priority
//                         )}`}
//                       >
//                         {ticket.priority}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* RIGHT PANEL */}
//         <div className="lg:col-span-2">
//           {selectedTicket ? (
//             <div className="bg-white border rounded-lg shadow-sm flex flex-col h-[75vh] sm:h-[80vh]">
              
//               {/* HEADER */}
//               <div className="p-3 sm:p-4 border-b flex justify-between">
//                 <div>
//                   <h2 className="font-semibold text-base sm:text-lg">
//                     {selectedTicket.title} {"("+selectedTicket.teacherName+")"}
//                   </h2>
//                   <p className="text-xs sm:text-sm text-muted-foreground">
//                     {selectedTicket.topic}
//                   </p>
//                 </div>

//                 <span
//                   className={`px-3 py-1 sm:py-2 rounded text-xs sm:text-sm ${getStatusColor(
//                     selectedTicket.status
//                   )}`}
//                 >
//                   {selectedTicket.status}
//                 </span>
//               </div>

//               {/* MESSAGES */}
//               <div className="flex-1 p-3 sm:p-4 space-y-3 overflow-y-auto bg-gray-50">
//                 {messages.length === 0 ? (
//                   <div className="text-center text-muted-foreground pt-10 sm:pt-20">
//                     <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-50" />
//                     No messages yet
//                   </div>
//                 ) : (
//                   messages.map((msg, idx) => (
//                     <div
//                       key={idx}
//                       className={`flex ${
//                         msg.senderType === "student"
//                           ? "justify-end"
//                           : "justify-start"
//                       }`}
//                     >
//                       <div
//                         className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow max-w-[85%] sm:max-w-xs ${
//                           msg.senderType === "student"
//                             ? "bg-primary text-white"
//                             : "bg-white border"
//                         }`}
//                       >
//                         <p className="text-sm sm:text-base">{msg.message}</p>
//                         <p
//                           className={`text-[10px] sm:text-xs mt-1 ${
//                             msg.senderType === "student"
//                               ? "opacity-80"
//                               : "text-muted-foreground"
//                           }`}
//                         >
//                           {new Date(msg.createdAt).toLocaleTimeString()}
//                         </p>
//                       </div>
//                     </div>
//                   ))
//                 )}
//               </div>

//               {/* INPUT BAR */}
//               {selectedTicket.status !== "closed" ? (
//                 <div className="p-3 sm:p-4 border-t flex gap-2">
//                   <input
//                     className="border p-2 rounded flex-1 focus:outline-none text-sm sm:text-base"
//                     value={newMessage}
//                     onChange={(e) => setNewMessage(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                     placeholder="Type your message…"
//                   />
//                   <button
//                     disabled={!newMessage.trim()}
//                     onClick={sendMessage}
//                     className="bg-primary text-white px-4 py-2 rounded disabled:opacity-60"
//                   >
//                     <Send className="w-4 h-4" />
//                   </button>
//                 </div>
//               ) : (
//                 <div className="text-center text-muted-foreground p-3 sm:p-4 border-t text-sm sm:text-base">
//                   Ticket Closed
//                 </div>
//               )}
//             </div>
//           ) : (
//             <div className="bg-white border rounded-lg shadow-sm h-[60vh] sm:h-[80vh] flex items-center justify-center">
//               <p className="text-muted-foreground text-sm sm:text-base">
//                 Select a ticket to view messages
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudenTicket;


import React, { useState, useEffect, useMemo, useRef } from "react";
import io from "socket.io-client";
import {
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Loader2,
} from "lucide-react";
import api from "@/api/api";
import { v4 as uuidv4 } from "uuid";

const socket = io("https://backend-node-8fmk.onrender.com");

// ✅ truncate helper: string(0,10)+"..."
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

const StudenTicket = () => {
  const [studentId] = useState(localStorage.getItem("studentId"));
  const [tickets, setTickets] = useState<any[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");

  // ✅ Loading + double click prevention
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  // auto scroll
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    socket.emit("user_connected", { userId: studentId, userType: "student" });

    fetchTickets();

    socket.on("receive_message", (data) => {
      if (selectedTicket && data.ticketId === selectedTicket._id) {
        setMessages((prev) => {
          if (prev.some((m) => m.clientId === data.clientId)) return prev;
          return [...prev, data];
        });
      }
    });

    socket.on("ticket_status_changed", (data) => {
      fetchTickets();
      if (selectedTicket && data._id === selectedTicket._id) {
        setSelectedTicket(data);
      }
    });

    return () => {
      socket.off("receive_message");
      socket.off("ticket_status_changed");
    };
  }, [selectedTicket]);

  // scroll to bottom when messages update
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchTickets = async () => {
    try {
      setLoadingTickets(true);
      const res = await api.get(`/tickets/student/${studentId}`);
      setTickets(res.data || []);
    } catch (err) {
      console.error("Failed to load tickets", err);
      setTickets([]);
    } finally {
      setLoadingTickets(false);
    }
  };

  const openTicket = async (ticket: any) => {
    try {
      setSelectedTicket(ticket);
      socket.emit("join_ticket", ticket._id);

      setLoadingMessages(true);
      const res = await api.get(`/messages/ticket/${ticket._id}`);
      setMessages(res.data || []);
    } catch (err) {
      console.error("Failed to load messages", err);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    if (!selectedTicket?._id) return;
    if (sending) return; // ✅ prevent double tap

    const clientId = uuidv4();

    const data = {
      ticketId: selectedTicket._id,
      senderId: studentId,
      senderType: "student",
      message: newMessage,
      timestamp: new Date(),
      clientId,
    };

    try {
      setSending(true);

      // emit first for realtime
      socket.emit("send_message", data);

      // save in DB
      await api.post("/messages", data);

      setNewMessage("");
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  };

  const getStatusIcon = (s: string) =>
    s === "closed" ? (
      <CheckCircle className="w-4 h-4 text-green-500" />
    ) : s === "in-progress" ? (
      <Clock className="w-4 h-4 text-blue-500" />
    ) : (
      <AlertCircle className="w-4 h-4 text-yellow-500" />
    );

  const getStatusColor = (s: string) =>
    s === "closed"
      ? "bg-green-100 text-green-700"
      : s === "in-progress"
      ? "bg-blue-100 text-blue-700"
      : "bg-yellow-100 text-yellow-700";

  const getPriorityColor = (p: string) =>
    p === "high"
      ? "bg-red-100 text-red-700"
      : p === "medium"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  const selectedTicketTitle = useMemo(() => {
    if (!selectedTicket) return "";
    return `${truncateText(selectedTicket.title, 18)} (${truncateText(
      selectedTicket.teacherName,
      12
    )})`;
  }, [selectedTicket]);

  // =============================
  // UI
  // =============================
  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">
          Support Tickets
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Chat with your teachers regarding your concerns
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* LEFT PANEL */}
        <div className="space-y-4">
          <div className="bg-white border rounded-lg shadow-sm p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-base sm:text-lg">My Tickets</h2>
            </div>

            {/* Tickets Loading */}
            {loadingTickets ? (
              <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin mb-2" />
                <p className="text-sm">Loading tickets...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground">
                <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-60" />
                <p>No tickets found</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[60vh] lg:max-h-[70vh] overflow-y-auto pr-1">
                {tickets.map((ticket) => (
                  <div
                    key={ticket._id}
                    onClick={() => openTicket(ticket)}
                    className={`p-3 border rounded-lg cursor-pointer transition ${
                      selectedTicket?._id === ticket._id
                        ? "bg-primary/10 border-primary"
                        : "hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex justify-between gap-2">
                      <span
                        className="font-medium text-sm sm:text-base truncate flex-1"
                        title={ticket.title}
                      >
                        {truncateText(ticket.title, 18)}{" "}
                        {"(" + truncateText(ticket.teacherName, 12) + ")"}
                      </span>
                      {getStatusIcon(ticket.status)}
                    </div>

                    <p
                      className="text-xs sm:text-sm text-muted-foreground truncate"
                      title={ticket.topic}
                    >
                      {truncateText(ticket.topic, 40)}
                    </p>

                    <div className="flex justify-between mt-2 gap-2">
                      <span
                        className={`px-2 py-1 rounded text-xs sm:text-sm ${getStatusColor(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>

                      <span
                        className={`px-2 py-1 rounded text-xs sm:text-sm ${getPriorityColor(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <div className="bg-white border rounded-lg shadow-sm flex flex-col h-[75vh] sm:h-[80vh]">
              {/* HEADER */}
              <div className="p-3 sm:p-4 border-b flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h2
                    className="font-semibold text-base sm:text-lg truncate"
                    title={`${selectedTicket.title} (${selectedTicket.teacherName})`}
                  >
                    {selectedTicketTitle}
                  </h2>
                  <p
                    className="text-xs sm:text-sm text-muted-foreground truncate"
                    title={selectedTicket.topic}
                  >
                    {truncateText(selectedTicket.topic, 55)}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 sm:py-2 rounded text-xs sm:text-sm whitespace-nowrap ${getStatusColor(
                    selectedTicket.status
                  )}`}
                >
                  {selectedTicket.status}
                </span>
              </div>

              {/* MESSAGES */}
              <div className="flex-1 p-3 sm:p-4 space-y-3 overflow-y-auto bg-gray-50">
                {loadingMessages ? (
                  <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                    <Loader2 className="w-6 h-6 animate-spin mb-2" />
                    <p className="text-sm">Loading messages...</p>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center text-muted-foreground pt-10 sm:pt-20">
                    <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    No messages yet
                  </div>
                ) : (
                  <>
                    {messages.map((msg, idx) => (
                      <div
                        key={msg._id || msg.clientId || idx}
                        className={`flex ${
                          msg.senderType === "student"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow max-w-[85%] sm:max-w-xs break-words ${
                            msg.senderType === "student"
                              ? "bg-primary text-white"
                              : "bg-white border"
                          }`}
                        >
                          <p className="text-sm sm:text-base">
                            {truncateText(msg.message, 400)}
                          </p>

                          <p
                            className={`text-[10px] sm:text-xs mt-1 ${
                              msg.senderType === "student"
                                ? "opacity-80"
                                : "text-muted-foreground"
                            }`}
                          >
                            {new Date(msg.createdAt || msg.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={bottomRef} />
                  </>
                )}
              </div>

              {/* INPUT BAR */}
              {selectedTicket.status !== "closed" ? (
                <div className="p-3 sm:p-4 border-t flex gap-2">
                  <input
                    className="border p-2 rounded flex-1 focus:outline-none text-sm sm:text-base"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type your message…"
                    disabled={sending}
                  />

                  <button
                    disabled={!newMessage.trim() || sending}
                    onClick={sendMessage}
                    className="bg-primary text-white px-4 py-2 rounded disabled:opacity-60 flex items-center justify-center"
                    title="Send"
                  >
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ) : (
                <div className="text-center text-muted-foreground p-3 sm:p-4 border-t text-sm sm:text-base">
                  Ticket Closed
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border rounded-lg shadow-sm h-[60vh] sm:h-[80vh] flex items-center justify-center">
              <p className="text-muted-foreground text-sm sm:text-base">
                Select a ticket to view messages
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudenTicket;
