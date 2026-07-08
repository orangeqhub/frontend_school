// // // import React, { useState, useEffect } from "react";
// // // import io from "socket.io-client";
// // // import { Send, X, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";
// // // import axios from "axios";
// // // import api from "@/api/api";

// // // const socket = io("https://backend-node-8fmk.onrender.com");

// // // const TeacherTicket = () => {
// // //   const [teacherId] = useState(localStorage.getItem("teacherId"));
// // //   const [schoolId] = useState(localStorage.getItem("schoolid")); // <-- your school id

// // //   const [tickets, setTickets] = useState([]);
// // //   const [students, setStudents] = useState([]);

// // //   const [selectedTicket, setSelectedTicket] = useState(null);
// // //   const [messages, setMessages] = useState([]);
// // //   const [newMessage, setNewMessage] = useState("");

// // //   const [showCreateTicket, setShowCreateTicket] = useState(false);

// // //   const [newTicket, setNewTicket] = useState({
// // //     studentId: "",
// // //     topic: "",
// // //     title: "",
// // //     description: "",
// // //     priority: "medium",
// // //   });

// // //   // =============================
// // //   // LOAD DATA
// // //   // =============================
// // //   useEffect(() => {
// // //     socket.emit("user_connected", { userId: teacherId, userType: "teacher" });

// // //     fetchTickets();
// // //     fetchStudents();

// // //     socket.on("receive_message", (data) => {
// // //       if (selectedTicket && data.ticketId === selectedTicket._id) {
// // //         setMessages((prev) => [...prev, data]);
// // //       }
// // //     });

// // //     socket.on("ticket_status_changed", () => fetchTickets());

// // //     return () => {
// // //       socket.off("receive_message");
// // //       socket.off("ticket_status_changed");
// // //     };
// // //   }, [selectedTicket]);

// // //   // =============================
// // //   // FETCH TICKETS
// // //   // =============================
// // //   const fetchTickets = async () => {
// // //     try {
// // //       const res = await api.get(`/tickets/teacher/${teacherId}`);
// // //       const data = await res.data;
// // //       setTickets(data);
// // //     } catch (error) {
// // //       console.error("Error fetching tickets:", error);
// // //     }
// // //   };

// // //   // =============================
// // //   // FETCH STUDENTS
// // //   // =============================
// // //   const fetchStudents = async () => {
// // //     try {
// // //       const res = await api.get(`/students?schoolId=${schoolId}`);
// // //       const data = await res.data;
// // //       setStudents(data);
// // //     } catch (err) {
// // //       console.error("Error loading students", err);
// // //     }
// // //   };

// // //   // =============================
// // //   // CREATE TICKET
// // //   // =============================
// // //   const createTicket = async () => {
// // //     if (
// // //       !newTicket.studentId ||
// // //       !newTicket.topic ||
// // //       !newTicket.title ||
// // //       !newTicket.description
// // //     ) {
// // //       alert("Please fill all fields");
// // //       return;
// // //     }

// // //     try {
// // //       const response = await api.post(
// // //         "/tickets",
// // //         {
// // //           ...newTicket,
// // //           teacherId,
// // //         },
// // //         {
// // //           headers: { "Content-Type": "application/json" },
// // //         }
// // //       );

// // //       const data = response.data;

// // //       if (data.success) {
// // //         setTickets((prev) => [data.ticket, ...prev]);
// // //         setShowCreateTicket(false);
// // //         setNewTicket({
// // //           studentId: "",
// // //           topic: "",
// // //           title: "",
// // //           description: "",
// // //           priority: "medium",
// // //         });

// // //         socket.emit("ticket_updated", data.ticket);
// // //       }
// // //     } catch (error) {
// // //       console.error("Error creating ticket:", error);
// // //     }
// // //   };

// // //   // =============================
// // //   // OPEN TICKET
// // //   // =============================
// // //   const openTicket = async (ticket) => {
// // //     setSelectedTicket(ticket);
// // //     socket.emit("join_ticket", ticket._id);

// // //     try {
// // //       const response = await api.get(`/messages/ticket/${ticket._id}`);

// // //       const data = response.data;

// // //       if (data.success) setMessages(data.messages);
// // //     } catch (error) {
// // //       console.error("Error fetching messages:", error);
// // //     }
// // //   };

// // //   // =============================
// // //   // SEND MESSAGE
// // //   // =============================
// // //   const sendMessage = async () => {
// // //     if (!newMessage.trim()) return;

// // //     const messageData = {
// // //       ticketId: selectedTicket._id,
// // //       senderId: teacherId,
// // //       senderType: "teacher",
// // //       message: newMessage,
// // //     };

// // //     socket.emit("send_message", messageData);

// // //     try {
// // //       await api.post("/messages", messageData, {
// // //         headers: { "Content-Type": "application/json" },
// // //       });
// // //     } catch (error) {
// // //       console.error("Error saving message:", error);
// // //     }

// // //     setNewMessage("");
// // //   };

// // //   // =============================
// // //   // CLOSE TICKET
// // //   // =============================
// // //   const closeTicket = async () => {
// // //     try {
// // //       const response = await api.patch(
// // //         `/tickets/${selectedTicket._id}/close`
// // //       );

// // //       const data = response.data;

// // //       if (data.success) {
// // //         setSelectedTicket(data.ticket);
// // //         fetchTickets();
// // //         socket.emit("ticket_updated", data.ticket);
// // //       }
// // //     } catch (error) {
// // //       console.error("Error closing ticket:", error);
// // //     }
// // //   };

// // //   // =============================
// // //   const getStatusIcon = (status) => {
// // //     if (status === "closed")
// // //       return <CheckCircle className="w-4 h-4 text-green-500" />;
// // //     if (status === "in-progress")
// // //       return <Clock className="w-4 h-4 text-blue-500" />;
// // //     return <AlertCircle className="w-4 h-4 text-yellow-500" />;
// // //   };

// // //   const getPriorityColor = (priority) => {
// // //     if (priority === "high") return "bg-red-100 text-red-700";
// // //     if (priority === "medium") return "bg-yellow-100 text-yellow-700";
// // //     return "bg-green-100 text-green-700";
// // //   };

// // //   // =============================
// // //   // RENDER UI
// // //   // =============================
// // //   return (
// // //     <div className="min-h-screen bg-gray-100">
// // //       <div className="bg-blue-600 text-white p-4 shadow-lg">
// // //         <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
// // //         <p className="text-blue-100">Teacher ID: {teacherId}</p>
// // //       </div>

// // //       <div className="container mx-auto p-4">
// // //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
// // //           {/* LEFT PANEL */}
// // //           <div className="lg:col-span-1">
// // //             <div className="bg-white rounded-lg shadow p-4 mb-4">
// // //               <div className="flex justify-between items-center mb-4">
// // //                 <h2 className="text-xl font-semibold">Tickets</h2>
// // //                 <button
// // //                   onClick={() => setShowCreateTicket(!showCreateTicket)}
// // //                   className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
// // //                 >
// // //                   <Plus className="w-5 h-5" />
// // //                 </button>
// // //               </div>

// // //               {/* CREATE TICKET */}
// // //               {showCreateTicket && (
// // //                 <div className="mb-4 p-3 bg-gray-50 rounded">
// // //                   {/* STUDENT SELECT */}
// // //                   <select
// // //                     value={newTicket.studentId}
// // //                     onChange={(e) =>
// // //                       setNewTicket({ ...newTicket, studentId: e.target.value })
// // //                     }
// // //                     className="w-full p-2 border rounded mb-2"
// // //                   >
// // //                     <option value="">Select Student</option>

// // //                     {students.map((std) => (
// // //                       <option key={std._id} value={std._id}>
// // //                         {std.name} ({std.studentId})
// // //                       </option>
// // //                     ))}
// // //                   </select>

// // //                   <input
// // //                     type="text"
// // //                     placeholder="Topic"
// // //                     value={newTicket.topic}
// // //                     onChange={(e) =>
// // //                       setNewTicket({ ...newTicket, topic: e.target.value })
// // //                     }
// // //                     className="w-full p-2 border rounded mb-2"
// // //                   />

// // //                   <input
// // //                     type="text"
// // //                     placeholder="Title"
// // //                     value={newTicket.title}
// // //                     onChange={(e) =>
// // //                       setNewTicket({ ...newTicket, title: e.target.value })
// // //                     }
// // //                     className="w-full p-2 border rounded mb-2"
// // //                   />

// // //                   <textarea
// // //                     placeholder="Description"
// // //                     value={newTicket.description}
// // //                     onChange={(e) =>
// // //                       setNewTicket({
// // //                         ...newTicket,
// // //                         description: e.target.value,
// // //                       })
// // //                     }
// // //                     className="w-full p-2 border rounded mb-2"
// // //                     rows={3}
// // //                   />

// // //                   <select
// // //                     value={newTicket.priority}
// // //                     onChange={(e) =>
// // //                       setNewTicket({ ...newTicket, priority: e.target.value })
// // //                     }
// // //                     className="w-full p-2 border rounded mb-2"
// // //                   >
// // //                     <option value="low">Low Priority</option>
// // //                     <option value="medium">Medium Priority</option>
// // //                     <option value="high">High Priority</option>
// // //                   </select>

// // //                   <button
// // //                     onClick={createTicket}
// // //                     className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
// // //                   >
// // //                     Create Ticket
// // //                   </button>
// // //                 </div>
// // //               )}

// // //               {/* TICKET LIST */}
// // //               <div className="space-y-2 max-h-96 overflow-y-auto">
// // //                 {tickets.map((ticket) => (
// // //                   <div
// // //                     key={ticket._id}
// // //                     onClick={() => openTicket(ticket)}
// // //                     className={`p-3 border rounded cursor-pointer hover:bg-gray-50 ${
// // //                       selectedTicket?._id === ticket._id
// // //                         ? "bg-blue-50 border-blue-500"
// // //                         : ""
// // //                     }`}
// // //                   >
// // //                     <div className="flex items-center justify-between mb-1">
// // //                       <span className="font-semibold text-sm">
// // //                         {ticket.title}
// // //                       </span>
// // //                       {getStatusIcon(ticket.status)}
// // //                     </div>

// // //                     <div className="flex items-center justify-between text-xs text-gray-600">
// // //                       <span>{ticket.topic}</span>
// // //                       <span
// // //                         className={`px-2 py-1 rounded ${getPriorityColor(
// // //                           ticket.priority
// // //                         )}`}
// // //                       >
// // //                         {ticket.priority}
// // //                       </span>
// // //                     </div>

// // //                     <p className="text-xs text-gray-500 mt-1">
// // //                       Student: {ticket.studentId}
// // //                     </p>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* RIGHT PANEL */}
// // //           <div className="lg:col-span-2">
// // //             {selectedTicket ? (
// // //               <div className="bg-white rounded-lg shadow h-full flex flex-col">
// // //                 <div className="p-4 border-b flex justify-between">
// // //                   <div>
// // //                     <h2 className="text-xl font-semibold">
// // //                       {selectedTicket.title}
// // //                     </h2>
// // //                     <p className="text-sm text-gray-600">
// // //                       {selectedTicket.topic}
// // //                     </p>
// // //                     <p className="text-xs text-gray-500 mt-1">
// // //                       {selectedTicket.description}
// // //                     </p>
// // //                   </div>

// // //                   <div className="flex gap-2">
// // //                     {selectedTicket.status !== "closed" && (
// // //                       <button
// // //                         onClick={closeTicket}
// // //                         className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 flex items-center gap-2"
// // //                       >
// // //                         <X className="w-4 h-4" />
// // //                         Close Ticket
// // //                       </button>
// // //                     )}

// // //                     <span
// // //                       className={`px-3 py-2 rounded text-sm font-medium ${
// // //                         selectedTicket.status === "closed"
// // //                           ? "bg-gray-200"
// // //                           : selectedTicket.status === "in-progress"
// // //                           ? "bg-blue-100 text-blue-700"
// // //                           : "bg-yellow-100 text-yellow-700"
// // //                       }`}
// // //                     >
// // //                       {selectedTicket.status}
// // //                     </span>
// // //                   </div>
// // //                 </div>

// // //                 {/* CHAT */}
// // //                 <div className="flex-1 overflow-y-auto p-4 space-y-3">
// // //                   {messages.map((msg, idx) => (
// // //                     <div
// // //                       key={idx}
// // //                       className={`flex ${
// // //                         msg.senderType === "teacher"
// // //                           ? "justify-end"
// // //                           : "justify-start"
// // //                       }`}
// // //                     >
// // //                       <div
// // //                         className={`max-w-xs px-4 py-2 rounded-lg ${
// // //                           msg.senderType === "teacher"
// // //                             ? "bg-blue-600 text-white"
// // //                             : "bg-gray-200 text-gray-900"
// // //                         }`}
// // //                       >
// // //                         <p className="text-sm">{msg.message}</p>
// // //                         <p className="text-xs mt-1 opacity-75">
// // //                           {new Date(msg.createdAt).toLocaleTimeString()}
// // //                         </p>
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </div>

// // //                 {/* INPUT */}
// // //                 {selectedTicket.status !== "closed" && (
// // //                   <div className="p-4 border-t flex gap-2">
// // //                     <input
// // //                       type="text"
// // //                       value={newMessage}
// // //                       onChange={(e) => setNewMessage(e.target.value)}
// // //                       onKeyPress={(e) => e.key === "Enter" && sendMessage()}
// // //                       placeholder="Type your message..."
// // //                       className="flex-1 p-2 border rounded"
// // //                     />
// // //                     <button
// // //                       onClick={sendMessage}
// // //                       className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
// // //                     >
// // //                       <Send className="w-5 h-5" />
// // //                     </button>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             ) : (
// // //               <div className="bg-white rounded-lg shadow h-full flex items-center justify-center">
// // //                 <p className="text-gray-500">
// // //                   Select a ticket to view conversation
// // //                 </p>
// // //               </div>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default TeacherTicket;




// // import React, { useState, useEffect } from "react";
// // import io from "socket.io-client";
// // import {
// //   Send,
// //   X,
// //   Plus,
// //   Clock,
// //   CheckCircle,
// //   AlertCircle,
// //   MessageSquare
// // } from "lucide-react";

// // import api from "@/api/api";

// // import {
// //   Card,
// //   CardHeader,
// //   CardTitle,
// //   CardContent
// // } from "@/components/ui/card";

// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";

// // import {
// //   Select,
// //   SelectTrigger,
// //   SelectContent,
// //   SelectItem,
// //   SelectValue
// // } from "@/components/ui/select";

// // import {
// //   Dialog,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogContent,
// //   DialogFooter
// // } from "@/components/ui/dialog";

// // import { Badge } from "@/components/ui/badge";

// // const socket = io("https://backend-node-8fmk.onrender.com");

// // export default function TeacherTicket() {

// //   const teacherId = localStorage.getItem("teacherId");
// //   const schoolId = localStorage.getItem("schoolid");

// //   const [tickets, setTickets] = useState<any[]>([]);
// //   const [students, setStudents] = useState<any[]>([]);
// //   const [classes, setClasses] = useState<any[]>([]);

// //   const [selectedTicket, setSelectedTicket] = useState<any>(null);
// //   const [messages, setMessages] = useState<any[]>([]);
// //   const [newMessage, setNewMessage] = useState("");

// //   const [showCreate, setShowCreate] = useState(false);

// //   const [selectedClassId, setSelectedClassId] = useState("");

// //   const [form, setForm] = useState({
// //     studentId: "",
// //     topic: "",
// //     title: "",
// //     description: "",
// //     priority: "medium"
// //   });

// //   // =====================================
// //   // SOCKET + DATA
// //   // =====================================
// //   useEffect(() => {
// //     socket.emit("user_connected", { userId: teacherId, userType: "teacher" });

// //     loadTickets();
// //     loadStudents();
// //     loadClasses();

// //     socket.on("receive_message", data => {
// //       if (selectedTicket && data.ticketId === selectedTicket._id)
// //         setMessages(prev => [...prev, data]);
// //     });

// //     socket.on("ticket_status_changed", loadTickets);

// //     return () => {
// //       socket.off("receive_message");
// //       socket.off("ticket_status_changed");
// //     };
// //   }, [selectedTicket]);

// //   async function loadTickets() {
// //     const res = await api.get(`/tickets/teacher/${teacherId}`);
// //     setTickets(res.data || []);
// //   }

// //   async function loadStudents() {
// //     const res = await api.get(`/students?schoolId=${schoolId}`);
// //     setStudents(res.data || []);
// //   }

// //   async function loadClasses() {
// //     const res = await api.get(`/classes/bySchool/${schoolId}`);
// //     setClasses(res.data || []);
// //   }

// //   const filteredStudents = selectedClassId
// //     ? students.filter(s => s.classId === selectedClassId)
// //     : [];

// //   // =====================================
// //   // CREATE TICKET
// //   // =====================================
// //   async function createTicket() {

// //     if (!form.studentId || !form.topic || !form.title || !form.description)
// //       return alert("Fill all fields");

// //     const res = await api.post("/tickets", {
// //       ...form,
// //       teacherId
// //     });

// //     if (res.data.success) {
// //       setTickets(prev => [res.data.ticket, ...prev]);
// //       setShowCreate(false);
// //       setForm({
// //         studentId: "",
// //         topic: "",
// //         title: "",
// //         description: "",
// //         priority: "medium"
// //       });
// //     }
// //   }

// //   // =====================================
// //   async function openTicket(ticket:any) {
// //     setSelectedTicket(ticket);
// //     socket.emit("join_ticket", ticket._id);

// //     const res = await api.get(`/messages/ticket/${ticket._id}`);
// //     if (res.data.success) setMessages(res.data.messages);
// //   }

// //   async function sendMessage() {
// //     if (!newMessage.trim()) return;

// //     const msg = {
// //       ticketId: selectedTicket._id,
// //       senderId: teacherId,
// //       senderType: "teacher",
// //       message: newMessage
// //     };

// //     socket.emit("send_message", msg);
// //     await api.post("/messages", msg);

// //     setNewMessage("");
// //   }

// //   async function closeTicket() {
// //     const res = await api.patch(`/tickets/${selectedTicket._id}/close`);
// //     if (res.data.success) {
// //       setSelectedTicket(res.data.ticket);
// //       loadTickets();
// //     }
// //   }

// //   // ===================================== UI HELPERS
// //   function statusBadge(status:string) {
// //     if (status === "closed")
// //       return <Badge className="bg-gray-200 text-gray-800">Closed</Badge>;

// //     if (status === "in-progress")
// //       return <Badge className="bg-blue-100 text-blue-700">In-Progress</Badge>;

// //     return <Badge className="bg-yellow-100 text-yellow-700">Open</Badge>;
// //   }

// //   function priorityBadge(priority:string) {
// //     if (priority === "high")
// //       return <Badge className="bg-red-100 text-red-700">High</Badge>;
// //     if (priority === "medium")
// //       return <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>;
// //     return <Badge className="bg-green-100 text-green-700">Low</Badge>;
// //   }

// //   return (
// //     <div className="space-y-6">

// //       {/* HEADER */}
// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //         <div>
// //           <h1 className="text-3xl font-bold font-heading">Support Tickets</h1>
// //           <p className="text-muted-foreground mt-1">
// //             Communicate with students & resolve issues
// //           </p>
// //         </div>

// //         <Button onClick={() => setShowCreate(true)}>
// //           <Plus className="mr-2 h-4 w-4" />
// //           New Ticket
// //         </Button>
// //       </div>

// //       <div className="grid gap-6 lg:grid-cols-3">

// //         {/* LEFT PANEL */}
// //         <Card className="lg:col-span-1">
// //           <CardHeader>
// //             <CardTitle>Your Tickets</CardTitle>
// //           </CardHeader>

// //           <CardContent className="space-y-3 max-h-[70vh] overflow-y-auto">

// //             {tickets.map(t => (
// //               <div
// //                 key={t._id}
// //                 onClick={() => openTicket(t)}
// //                 className={`p-3 rounded border cursor-pointer hover:bg-muted ${
// //                   selectedTicket?._id === t._id
// //                     ? "border-primary bg-primary/10"
// //                     : ""
// //                 }`}
// //               >
// //                 <div className="flex justify-between">
// //                   <p className="font-semibold text-sm">{t.title}</p>
// //                   {statusBadge(t.status)}
// //                 </div>

// //                 <div className="flex justify-between text-xs mt-1">
// //                   <span>{t.topic}</span>
// //                   {priorityBadge(t.priority)}
// //                 </div>
// //               </div>
// //             ))}

// //           </CardContent>
// //         </Card>

// //         {/* RIGHT PANEL */}
// //         <Card className="lg:col-span-2">
// //           {selectedTicket ? (
// //             <>
// //               <CardHeader>
// //                 <div className="flex justify-between">
// //                   <div>
// //                     <CardTitle>{selectedTicket.title}</CardTitle>
// //                     <p className="text-sm text-muted-foreground">
// //                       {selectedTicket.topic}
// //                     </p>
// //                   </div>

// //                   <div className="flex gap-2">
// //                     {statusBadge(selectedTicket.status)}
// //                     {priorityBadge(selectedTicket.priority)}
// //                   </div>
// //                 </div>
// //               </CardHeader>

// //               <CardContent className="flex flex-col h-[70vh]">

// //                 {/* CHAT */}
// //                 <div className="flex-1 overflow-y-auto space-y-3 p-2">
// //                   {messages.map((m, i) => (
// //                     <div
// //                       key={i}
// //                       className={`flex ${
// //                         m.senderType === "teacher"
// //                           ? "justify-end"
// //                           : "justify-start"
// //                       }`}
// //                     >
// //                       <div
// //                         className={`px-4 py-2 rounded-lg max-w-xs ${
// //                           m.senderType === "teacher"
// //                             ? "bg-primary text-white"
// //                             : "bg-muted"
// //                         }`}
// //                       >
// //                         <p className="text-sm">{m.message}</p>
// //                         <p className="text-[10px] opacity-75 mt-1">
// //                           {new Date(m.createdAt).toLocaleTimeString()}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 {/* INPUT */}
// //                 {selectedTicket.status !== "closed" && (
// //                   <div className="flex gap-2 mt-3">
// //                     <Input
// //                       placeholder="Type your message…"
// //                       value={newMessage}
// //                       onChange={e => setNewMessage(e.target.value)}
// //                       onKeyDown={e => e.key === "Enter" && sendMessage()}
// //                     />
// //                     <Button onClick={sendMessage}>
// //                       <Send />
// //                     </Button>
// //                     <Button variant="destructive" onClick={closeTicket}>
// //                       Close
// //                     </Button>
// //                   </div>
// //                 )}
// //               </CardContent>
// //             </>
// //           ) : (
// //             <div className="h-[70vh] flex items-center justify-center">
// //               <p className="text-muted-foreground">
// //                 Select a ticket to view conversation
// //               </p>
// //             </div>
// //           )}
// //         </Card>
// //       </div>

// //       {/* CREATE TICKET DIALOG */}
// //       <Dialog open={showCreate} onOpenChange={setShowCreate}>
// //         <DialogContent>
// //           <DialogHeader>
// //             <DialogTitle>Create Ticket</DialogTitle>
// //           </DialogHeader>

// //           <div className="space-y-3">

// //             {/* CLASS */}
// //             <Select
// //               value={selectedClassId}
// //               onValueChange={v => {
// //                 setSelectedClassId(v);
// //                 setForm({ ...form, studentId: "" });
// //               }}
// //             >
// //               <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
// //               <SelectContent>
// //                 {classes.map(c => (
// //                   <SelectItem value={c._id} key={c._id}>
// //                     {c.className}-{c.section}
// //                   </SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>

// //             {/* STUDENT */}
// //             <Select
// //               value={form.studentId}
// //               disabled={!selectedClassId}
// //               onValueChange={v => setForm({ ...form, studentId: v })}
// //             >
// //               <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
// //               <SelectContent>
// //                 {filteredStudents.map(s => (
// //                   <SelectItem key={s._id} value={s._id}>
// //                     {s.name} ({s.rollNumber})
// //                   </SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>

// //             <Input
// //               placeholder="Topic"
// //               value={form.topic}
// //               onChange={e => setForm({ ...form, topic: e.target.value })}
// //             />

// //             <Input
// //               placeholder="Title"
// //               value={form.title}
// //               onChange={e => setForm({ ...form, title: e.target.value })}
// //             />

// //             <textarea
// //               className="border rounded p-2"
// //               rows={3}
// //               placeholder="Description"
// //               value={form.description}
// //               onChange={e => setForm({ ...form, description: e.target.value })}
// //             />

// //             <Select
// //               value={form.priority}
// //               onValueChange={v => setForm({ ...form, priority: v })}
// //             >
// //               <SelectTrigger><SelectValue /></SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="low">Low</SelectItem>
// //                 <SelectItem value="medium">Medium</SelectItem>
// //                 <SelectItem value="high">High</SelectItem>
// //               </SelectContent>
// //             </Select>
// //           </div>

// //           <DialogFooter>
// //             <Button variant="outline" onClick={() => setShowCreate(false)}>
// //               Cancel
// //             </Button>
// //             <Button onClick={createTicket}>Create</Button>
// //           </DialogFooter>
// //         </DialogContent>
// //       </Dialog>
// //     </div>
// //   );
// // }


// import React, { useState, useEffect } from "react";
// import io from "socket.io-client";
// import {
//   Send,
//   X,
//   Plus,
// } from "lucide-react";

// import api from "@/api/api";

// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// import {
//   Select,
//   SelectTrigger,
//   SelectContent,
//   SelectItem,
//   SelectValue
// } from "@/components/ui/select";

// import {
//   Dialog,
//   DialogHeader,
//   DialogTitle,
//   DialogContent,
//   DialogFooter
// } from "@/components/ui/dialog";

// import { Badge } from "@/components/ui/badge";
// import { v4 as uuidv4 } from 'uuid';

// const socket = io("https://backend-node-8fmk.onrender.com");

// export default function TeacherTicket() {

//   const teacherId = localStorage.getItem("teacherId");
//   const schoolId = localStorage.getItem("schoolid");

//   const [tickets, setTickets] = useState<any[]>([]);
//   const [students, setStudents] = useState<any[]>([]);
//   const [classes, setClasses] = useState<any[]>([]);

//   const [selectedTicket, setSelectedTicket] = useState<any>(null);
//   const [messages, setMessages] = useState<any[]>([]);
//   const [newMessage, setNewMessage] = useState("");

//   const [showCreate, setShowCreate] = useState(false);
//   const [showSuccess, setShowSuccess] = useState(false);

//   const [creating, setCreating] = useState(false);
//   const [closing, setClosing] = useState(false);

//   const [selectedClassId, setSelectedClassId] = useState("");

//   const [form, setForm] = useState({
//     studentId: "",
//     topic: "",
//     title: "",
//     description: "",
//     priority: "medium"
//   });

//   // SOCKET
//   useEffect(() => {
//     socket.emit("user_connected", { userId: teacherId, userType: "teacher" });

//     loadTickets();
//     loadStudents();
//     loadClasses();

//     socket.on("receive_message", data => {
//       if (selectedTicket && data.ticketId === selectedTicket._id)
//         {setMessages(prev => {
//           if (prev.some(m => m.clientId === data.clientId)) return prev;
//           return [...prev, data];
//         });
//       }
//     });

//     socket.on("ticket_status_changed", loadTickets);

//     return () => {
//       socket.off("receive_message");
//       socket.off("ticket_status_changed");
//     };
//   }, [selectedTicket]);


//   async function loadTickets() {
//     const res = await api.get(`/tickets/teacher/${teacherId}`);
//     setTickets(res.data || []);
//   }

//   async function loadStudents() {
//     const res = await api.get(`/students?schoolId=${schoolId}`);
//     setStudents(res.data || []);
//   }

//   async function loadClasses() {
//     const res = await api.get(`/classes/bySchool/${schoolId}`);
//     setClasses(res.data || []);
//   }

//   const filteredStudents = selectedClassId
//     ? students.filter(s => s.classId === selectedClassId)
//     : [];

//   // CREATE TICKET
//   async function createTicket() {

//     if (!form.studentId || !form.topic || !form.title || !form.description)
//       return alert("Fill all fields");

//     try {
//       setCreating(true);

//       const res = await api.post("/tickets", {
//         ...form,
//         teacherId
//       });

//       console.log(res)
//       if (res.status == 200) {
//         setTickets(prev => [res.data, ...prev]);
//         setShowCreate(false);
//         setShowSuccess(true);

//         setForm({
//           studentId: "",
//           topic: "",
//           title: "",
//           description: "",
//           priority: "medium"
//         });
//       }

//     }
//     catch (error){
//       console.log(error)
//     } finally {
//       setCreating(false);
//     }
//   }

//   // OPEN TICKET
//   async function openTicket(ticket:any) {
//     setSelectedTicket(ticket);
//     socket.emit("join_ticket", ticket._id);

//     const res = await api.get(`/messages/ticket/${ticket._id}`);
//     if (res.status==200) setMessages(res.data);
//   }

//   // SEND MESSAGE
//   async function sendMessage() {
//     if (!newMessage.trim()) return;

//     const clientId = uuidv4();


//     const msg = {
//       ticketId: selectedTicket._id,
//       senderId: teacherId,
//       senderType: "teacher",
//       message: newMessage,
//       timestamp:new Date(),
//       clientId
//     };

//     socket.emit("send_message", msg);
//     await api.post("/messages", msg);

//     setNewMessage("");
//   }

//   // CLOSE TICKET
//   async function closeTicket() {

//     try {
//       setClosing(true);

//       const res = await api.patch(`/tickets/${selectedTicket._id}/close`);

//       if (res.status == 200) {
//         setSelectedTicket(res.data);
//         await loadTickets();
//         socket.emit("ticket_updated");
//       }

//     } finally {
//       setClosing(false);
//     }
//   }

//   // STATUS UI
//   function statusBadge(status:string) {
//     if (status === "closed")
//       return <Badge className="bg-gray-200 text-gray-800">Closed</Badge>;
//     if (status === "in-progress")
//       return <Badge className="bg-blue-100 text-blue-700">In-Progress</Badge>;
//     return <Badge className="bg-yellow-100 text-yellow-700">Open</Badge>;
//   }

//   function priorityBadge(priority:string) {
//     if (priority === "high") return <Badge className="bg-red-100 text-red-700">High</Badge>;
//     if (priority === "medium") return <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>;
//     return <Badge className="bg-green-100 text-green-700">Low</Badge>;
//   }

//   return (
//     <div className="space-y-6">

//       {/* HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold font-heading">Support Tickets</h1>
//           <p className="text-muted-foreground mt-1">
//             Communicate with students & resolve issues
//           </p>
//         </div>

//         <Button onClick={() => setShowCreate(true)}>
//           <Plus className="mr-2 h-4 w-4" />
//           New Ticket
//         </Button>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-3">

//         {/* LEFT PANEL */}
//         <Card className="lg:col-span-1">
//           <CardHeader><CardTitle>Your Tickets</CardTitle></CardHeader>

//           <CardContent className="space-y-3 max-h-[70vh] overflow-y-auto">
//             {tickets.map(t => (
//               <div
//                 key={t._id}
//                 onClick={() => openTicket(t)}
//                 className={`p-3 rounded border cursor-pointer hover:bg-muted ${
//                   selectedTicket?._id === t?._id
//                   ? "border-primary bg-primary/10"
//                   : ""
//                 }`}
//               >
//                 <div className="flex justify-between">
//                   <p className="font-semibold text-sm">{t.title}{"("+t.studentName+")"}</p>
//                   {statusBadge(t.status)}
//                 </div>

//                 <div className="flex justify-between text-xs mt-1">
//                   <span>{t.topic}</span>
//                   {priorityBadge(t.priority)}
//                 </div>
//               </div>
//             ))}
//           </CardContent>
//         </Card>

//         {/* RIGHT PANEL */}
//         <Card className="lg:col-span-2">
//           {selectedTicket ? (
//             <>
//               <CardHeader>
//                 <div className="flex justify-between">
//                   <div>
//                     <CardTitle>{selectedTicket.title}{"("+selectedTicket.studentName+")"}</CardTitle>
//                     <p className="text-sm text-muted-foreground">{selectedTicket.topic}</p>
//                   </div>

//                   <div className="flex gap-2">
//                     {statusBadge(selectedTicket.status)}
//                     {priorityBadge(selectedTicket.priority)}
//                   </div>
//                 </div>
//               </CardHeader>

//               <CardContent className="flex flex-col h-[70vh]">

//                 <div className="flex-1 overflow-y-auto space-y-3 p-2">
//                   {messages.map((m,i)=>(
//                     <div key={i} className={`flex ${
//                       m.senderType==="teacher" ? "justify-end":"justify-start"
//                     }`}>
//                       <div className={`px-4 py-2 rounded-lg max-w-xs ${
//                         m.senderType==="teacher" ? "bg-primary text-white":"bg-muted"
//                       }`}>
//                         <p>{m.message}</p>
//                         <p className="text-[10px] opacity-75 mt-1">
//                           {new Date(m.createdAt?m.createdAt:m.timestamp).toLocaleTimeString()}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {selectedTicket.status !== "closed" && (
//                   <div className="flex gap-2 mt-3">
//                     <Input
//                       value={newMessage}
//                       onChange={e=>setNewMessage(e.target.value)}
//                       placeholder="Type your message…"
//                     />
//                     <Button disabled={!newMessage.trim()} onClick={sendMessage}>
//                       <Send />
//                     </Button>
//                     <Button
//                       variant="destructive"
//                       disabled={closing}
//                       onClick={closeTicket}
//                     >
//                       {closing ? "Closing…" : "Close"}
//                     </Button>
//                   </div>
//                 )}

//               </CardContent>
//             </>
//           ) : (
//             <div className="h-[70vh] flex items-center justify-center">
//               <p className="text-muted-foreground">Select a ticket to view conversation</p>
//             </div>
//           )}
//         </Card>
//       </div>

//       {/* CREATE DIALOG */}
//       <Dialog open={showCreate} onOpenChange={setShowCreate}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Create Ticket</DialogTitle>
//           </DialogHeader>

//           <div className="space-y-3">

//             <Select
//               value={selectedClassId}
//               onValueChange={v=>{
//                 setSelectedClassId(v);
//                 setForm({...form,studentId:""});
//               }}
//             >
//               <SelectTrigger><SelectValue placeholder="Select class"/></SelectTrigger>
//               <SelectContent>
//                 {classes.map(c=>(
//                   <SelectItem key={c._id} value={c._id}>
//                     {c.className}-{c.section}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>

//             <Select
//               value={form.studentId}
//               disabled={!selectedClassId}
//               onValueChange={v=>setForm({...form,studentId:v})}
//             >
//               <SelectTrigger><SelectValue placeholder="Select student"/></SelectTrigger>
//               <SelectContent>
//                 {filteredStudents.map(s=>(
//                   <SelectItem key={s._id} value={s._id}>
//                     {s.name} ({s.rollNumber})
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>

//             <Input value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})} placeholder="Topic"/>
//             <Input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title"/>

//             <textarea
//               className="border rounded p-2"
//               rows={3}
//               value={form.description}
//               onChange={e=>setForm({...form,description:e.target.value})}
//               placeholder="Description"
//             />

//             <Select value={form.priority} onValueChange={v=>setForm({...form,priority:v})}>
//               <SelectTrigger><SelectValue /></SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="low">Low</SelectItem>
//                 <SelectItem value="medium">Medium</SelectItem>
//                 <SelectItem value="high">High</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           <DialogFooter>
//             <Button variant="outline" onClick={()=>setShowCreate(false)}>Cancel</Button>
//             <Button disabled={creating} onClick={createTicket}>
//               {creating ? "Creating…" : "Create"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* SUCCESS POPUP */}
//       <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Ticket Created 🎉</DialogTitle>
//           </DialogHeader>
//           <p className="text-muted-foreground">
//             Your ticket was successfully created.
//           </p>
//           <DialogFooter>
//             <Button onClick={()=>setShowSuccess(false)}>OK</Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import io from "socket.io-client";
import { Send, Plus, RefreshCw } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

import api from "@/api/api";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

const socket = io("https://backend-node-8fmk.onrender.com");

export default function TeacherTicket() {
  const teacherId = localStorage.getItem("teacherId");
  const schoolId = localStorage.getItem("schoolid");

  const [tickets, setTickets] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);

  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [creating, setCreating] = useState(false);
  const [closing, setClosing] = useState(false);

  const [selectedClassId, setSelectedClassId] = useState("");

  const [form, setForm] = useState({
    studentId: "",
    topic: "",
    title: "",
    description: "",
    priority: "medium",
  });

  // ✅ Loading states
  const [loadingTickets, setLoadingTickets] = useState(true);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [refreshingTickets, setRefreshingTickets] = useState(false);

  // ✅ Prevent double open ticket taps
  const [openingTicketId, setOpeningTicketId] = useState<string | null>(null);

  // ✅ truncation helper (your requested style)
  const truncateText = (text: any, len = 10) => {
    if (!text) return "";
    const str = String(text);
    return str.length > len ? str.substring(0, len) + "..." : str;
  };

  // SOCKET
  useEffect(() => {
    if (!teacherId) return;

    socket.emit("user_connected", { userId: teacherId, userType: "teacher" });

    loadTickets();
    loadStudents();
    loadClasses();

    socket.on("receive_message", (data) => {
      if (selectedTicket && data.ticketId === selectedTicket._id) {
        setMessages((prev) => {
          if (prev.some((m) => m.clientId === data.clientId)) return prev;
          return [...prev, data];
        });
      }
    });

    socket.on("ticket_status_changed", loadTickets);

    return () => {
      socket.off("receive_message");
      socket.off("ticket_status_changed");
    };
  }, [selectedTicket, teacherId]);

  async function loadTickets() {
    try {
      setLoadingTickets(true);
      const res = await api.get(`/tickets/teacher/${teacherId}`);
      setTickets(res.data || []);
    } catch (e) {
      console.log(e);
      setTickets([]);
    } finally {
      setLoadingTickets(false);
    }
  }

  async function loadStudents() {
    try {
      setLoadingStudents(true);
      const res = await api.get(`/students?schoolId=${schoolId}`);
      setStudents(res.data || []);
    } catch (e) {
      console.log(e);
      setStudents([]);
    } finally {
      setLoadingStudents(false);
    }
  }

  async function loadClasses() {
    try {
      setLoadingClasses(true);
      const res = await api.get(`/classes/bySchool/${schoolId}`);
      setClasses(res.data || []);
    } catch (e) {
      console.log(e);
      setClasses([]);
    } finally {
      setLoadingClasses(false);
    }
  }

  const filteredStudents = useMemo(() => {
    return selectedClassId ? students.filter((s) => s.classId === selectedClassId) : [];
  }, [selectedClassId, students]);

  // CREATE TICKET
  async function createTicket() {
    if (!form.studentId || !form.topic || !form.title || !form.description)
      return alert("Fill all fields");

    try {
      setCreating(true);

      const res = await api.post("/tickets", {
        ...form,
        teacherId,
      });

      if (res.status == 200) {
        setTickets((prev) => [res.data, ...prev]);
        setShowCreate(false);
        setShowSuccess(true);

        setForm({
          studentId: "",
          topic: "",
          title: "",
          description: "",
          priority: "medium",
        });

        setSelectedClassId("");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setCreating(false);
    }
  }

  // OPEN TICKET
  async function openTicket(ticket: any) {
    if (!ticket?._id) return;
    if (openingTicketId === ticket._id) return;

    try {
      setOpeningTicketId(ticket._id);
      setSelectedTicket(ticket);
      setMessages([]);
      setLoadingMessages(true);

      socket.emit("join_ticket", ticket._id);

      const res = await api.get(`/messages/ticket/${ticket._id}`);
      if (res.status == 200) setMessages(res.data || []);
    } catch (e) {
      console.log(e);
      setMessages([]);
    } finally {
      setLoadingMessages(false);
      setOpeningTicketId(null);
    }
  }

  // SEND MESSAGE
  async function sendMessage() {
    if (!newMessage.trim()) return;
    if (!selectedTicket?._id) return;
    if (sending) return;

    try {
      setSending(true);

      const clientId = uuidv4();

      const msg = {
        ticketId: selectedTicket._id,
        senderId: teacherId,
        senderType: "teacher",
        message: newMessage,
        timestamp: new Date(),
        clientId,
      };

      socket.emit("send_message", msg);
      await api.post("/messages", msg);

      setNewMessage("");
    } catch (e) {
      console.log(e);
    } finally {
      setSending(false);
    }
  }

  // CLOSE TICKET
  async function closeTicket() {
    if (!selectedTicket?._id) return;
    if (closing) return;

    try {
      setClosing(true);

      const res = await api.patch(`/tickets/${selectedTicket._id}/close`);

      if (res.status == 200) {
        setSelectedTicket(res.data);
        await loadTickets();
        socket.emit("ticket_updated");
      }
    } finally {
      setClosing(false);
    }
  }

  const refreshTickets = async () => {
    if (refreshingTickets) return;
    try {
      setRefreshingTickets(true);
      await loadTickets();
    } finally {
      setRefreshingTickets(false);
    }
  };

  // STATUS UI
  function statusBadge(status: string) {
    if (status === "closed")
      return <Badge className="bg-gray-200 text-gray-800">Closed</Badge>;
    if (status === "in-progress")
      return <Badge className="bg-blue-100 text-blue-700">In-Progress</Badge>;
    return <Badge className="bg-yellow-100 text-yellow-700">Open</Badge>;
  }

  function priorityBadge(priority: string) {
    if (priority === "high")
      return <Badge className="bg-red-100 text-red-700">High</Badge>;
    if (priority === "medium")
      return <Badge className="bg-yellow-100 text-yellow-700">Medium</Badge>;
    return <Badge className="bg-green-100 text-green-700">Low</Badge>;
  }

  const canSend = selectedTicket?.status !== "closed" && !!newMessage.trim();

  const canCreate =
    !!selectedClassId &&
    !!form.studentId &&
    !!form.topic.trim() &&
    !!form.title.trim() &&
    !!form.description.trim() &&
    !creating;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Support Tickets</h1>
          <p className="text-muted-foreground mt-1">
            Communicate with students & resolve issues
          </p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={refreshTickets}
            disabled={loadingTickets || refreshingTickets}
            className="flex-1 sm:flex-none"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${refreshingTickets ? "animate-spin" : ""}`}
            />
            {refreshingTickets ? "Refreshing..." : "Refresh"}
          </Button>

          <Button onClick={() => setShowCreate(true)} className="flex-1 sm:flex-none">
            <Plus className="mr-2 h-4 w-4" />
            New Ticket
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT PANEL */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle>Your Tickets</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 max-h-[70vh] overflow-y-auto">
            {loadingTickets ? (
              <div className="text-sm text-muted-foreground text-center py-10">
                Loading tickets...
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-sm text-muted-foreground text-center py-10">
                No tickets found
              </div>
            ) : (
              tickets.map((t) => (
                <button
                  key={t._id}
                  onClick={() => openTicket(t)}
                  disabled={openingTicketId === t._id}
                  className={`
                    w-full text-left p-3 rounded border transition
                    hover:bg-muted
                    disabled:opacity-60 disabled:cursor-not-allowed
                    ${selectedTicket?._id === t?._id ? "border-primary bg-primary/10" : ""}
                  `}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className="font-semibold text-sm min-w-0 flex-1 truncate"
                      title={t.title}
                    >
                      {truncateText(t.title, 22)}{" "}
                      <span className="text-muted-foreground font-medium">
                        ({truncateText(t.studentName, 12)})
                      </span>
                    </p>

                    <div className="flex-shrink-0">{statusBadge(t.status)}</div>
                  </div>

                  <div className="flex items-center justify-between text-xs mt-1 gap-2">
                    <span className="text-muted-foreground truncate" title={t.topic}>
                      {truncateText(t.topic, 16)}
                    </span>
                    <div className="flex-shrink-0">{priorityBadge(t.priority)}</div>
                  </div>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* RIGHT PANEL */}
        <Card className="lg:col-span-2">
          {selectedTicket ? (
            <>
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="truncate" title={selectedTicket.title}>
                      {selectedTicket.title}{" "}
                      <span className="text-muted-foreground font-medium">
                        ({selectedTicket.studentName})
                      </span>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground truncate" title={selectedTicket.topic}>
                      {selectedTicket.topic}
                    </p>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {statusBadge(selectedTicket.status)}
                    {priorityBadge(selectedTicket.priority)}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col h-[70vh]">
                {/* MESSAGES */}
                <div className="flex-1 overflow-y-auto space-y-3 p-2 bg-muted/20 rounded-md">
                  {loadingMessages ? (
                    <div className="text-sm text-muted-foreground text-center py-10">
                      Loading messages...
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="text-sm text-muted-foreground text-center py-10">
                      No messages yet
                    </div>
                  ) : (
                    messages.map((m, i) => (
                      <div
                        key={i}
                        className={`flex ${
                          m.senderType === "teacher" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`px-4 py-2 rounded-lg max-w-[85%] sm:max-w-xs break-words ${
                            m.senderType === "teacher"
                              ? "bg-primary text-white"
                              : "bg-white border"
                          }`}
                        >
                          <p className="text-sm sm:text-base">{m.message}</p>
                          <p className="text-[10px] opacity-75 mt-1">
                            {new Date(m.createdAt ? m.createdAt : m.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* INPUT */}
                {selectedTicket.status !== "closed" ? (
                  <div className="flex flex-col sm:flex-row gap-2 mt-3">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message…"
                      disabled={sending}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") sendMessage();
                      }}
                    />

                    <div className="flex gap-2">
                      <Button
                        disabled={!canSend || sending}
                        onClick={sendMessage}
                        className="flex-1 sm:flex-none"
                      >
                        {sending ? (
                          <span className="text-sm">Sending...</span>
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                      </Button>

                      <Button
                        variant="destructive"
                        disabled={closing || sending}
                        onClick={closeTicket}
                        className="flex-1 sm:flex-none"
                      >
                        {closing ? "Closing…" : "Close"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 text-center text-sm text-muted-foreground border rounded-md p-3">
                    Ticket Closed
                  </div>
                )}
              </CardContent>
            </>
          ) : (
            <div className="h-[70vh] flex items-center justify-center">
              <p className="text-muted-foreground">
                Select a ticket to view conversation
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* CREATE DIALOG */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Ticket</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <Select
              value={selectedClassId}
              onValueChange={(v) => {
                setSelectedClassId(v);
                setForm({ ...form, studentId: "" });
              }}
              disabled={loadingClasses || creating}
            >
              <SelectTrigger>
                <SelectValue placeholder={loadingClasses ? "Loading classes..." : "Select class"} />
              </SelectTrigger>
              <SelectContent>
                {classes.map((c) => (
                  <SelectItem key={c._id} value={c._id}>
                    {truncateText(c.className, 10)}-{truncateText(c.section, 10)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={form.studentId}
              disabled={!selectedClassId || loadingStudents || creating}
              onValueChange={(v) => setForm({ ...form, studentId: v })}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    !selectedClassId
                      ? "Select class first"
                      : loadingStudents
                      ? "Loading students..."
                      : "Select student"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {filteredStudents.map((s) => (
                  <SelectItem key={s._id} value={s._id}>
                    {truncateText(s.name, 18)} ({truncateText(s.rollNumber, 10)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="Topic"
              disabled={creating}
            />
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Title"
              disabled={creating}
            />

            <textarea
              className="border rounded p-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Description"
              disabled={creating}
            />

            <Select
              value={form.priority}
              onValueChange={(v) => setForm({ ...form, priority: v })}
              disabled={creating}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)} disabled={creating}>
              Cancel
            </Button>
            <Button disabled={!canCreate} onClick={createTicket}>
              {creating ? "Creating…" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* SUCCESS POPUP */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ticket Created 🎉</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Your ticket was successfully created.
          </p>
          <DialogFooter>
            <Button onClick={() => setShowSuccess(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
