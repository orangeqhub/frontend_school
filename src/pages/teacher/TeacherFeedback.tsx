// import api from "@/api/api";
// import { useEffect, useState } from "react";

// interface TimetableItem {
//   _id: string;
//   classId: string;
//   subject: string;
//   day: string;
//   time: string;
// }

// interface Student {
//   _id: string;
//   name: string;
// }

// interface FeedbackEntry {
//   mood?: "happy" | "angry";
//   comment?: string;
// }

// export default function TeacherFeedback() {
//   const teacherId = localStorage.getItem("teacherId");
//   const schoolId = localStorage.getItem("schoolid")
//   const [timetable, setTimetable] = useState<TimetableItem[]>([]);
//   const [selectedSession, setSelectedSession] = useState<TimetableItem | null>(null);

//   const [students, setStudents] = useState<Student[]>([]);
//   const [feedback, setFeedback] = useState<Record<string, FeedbackEntry>>({});
//   const [existingFeedback, setExistingFeedback] = useState<Record<string, FeedbackEntry>>({});

//   const [sessionDate, setSessionDate] = useState(
//     new Date().toISOString().split("T")[0]
//   );

//   const [loading, setLoading] = useState(false);
//   const [loadingStudents, setLoadingStudents] = useState(false);

//   /* ================= LOAD TIMETABLE ================= */
//   useEffect(() => {
//     const loadTimetable = async () => {
//       const res = await api.get(`/timetable/byTeacher/today/${teacherId}`);
//       setTimetable(res.data);
//     };
//     loadTimetable();
//   }, [teacherId]);

//   /* ================= SELECT SESSION ================= */
//   const handleSelectSession = async (session: TimetableItem) => {
//     setSelectedSession(session);
//     setFeedback({});
//     setExistingFeedback({});
//     setStudents([]);
//     setLoadingStudents(true);

//     const res = await api.get(`/students/class/${session.classId}`);
//     setStudents(res.data.data);

//     setLoadingStudents(false);

//     loadExistingFeedback(session._id, sessionDate);
//   };

//   /* ================= LOAD EXISTING FEEDBACK ================= */
//   const loadExistingFeedback = async (timetableId: string, date: string) => {
//     try {
//       const res = await api.get(
//         `/feedback?timetableId=${timetableId}&sessionDate=${date}`
//       );

//       const map: Record<string, FeedbackEntry> = {};
//       res.data.feedback.forEach((f: any) => {
//         map[f.studentId] = {
//           mood: f.mood,
//           comment: f.comment,
//         };
//       });

//       setExistingFeedback(map);
//       setFeedback(map); // prefill so user can update
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   /* ================= UPDATE FEEDBACK ================= */
//   const updateFeedback = (studentId: string, mood?: "happy" | "angry", comment?: string) => {
//     setFeedback(prev => ({
//       ...prev,
//       [studentId]: {
//         mood: mood ?? prev[studentId]?.mood,
//         comment: comment ?? prev[studentId]?.comment,
//       },
//     }));
//   };

//   /* ================= SUBMIT ================= */
//   const submitFeedback = async () => {
//     if (!selectedSession) return;

//     setLoading(true);

//     const payload = {
//       timetableId: selectedSession._id,
//       sessionDate,
//       teacherId,
//       schoolId,
//       classId:selectedSession.classId,
//       students: Object.entries(feedback).map(([studentId, f]) => ({
//         studentId,
//         mood: f.mood,
//         comment: f.comment ?? "",
//       })),
//     };

//     await api.post("/feedback", payload);

//     alert("Feedback submitted successfully 🎉");
//     setLoading(false);
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto space-y-6">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold">Teacher Session Feedback</h1>
//         <p className="text-gray-600">
//           Select a session and record your students' moods and comments.
//         </p>
//       </div>

//       {/* DATE PICKER */}
//       {/* <div className="flex gap-3 items-center">
//         <span className="font-medium">Session Date:</span>
//         <input
//           type="date"
//           className="border rounded px-3 py-1"
//           value={sessionDate}
//           onChange={e => {
//             setSessionDate(e.target.value);
//             if (selectedSession)
//               loadExistingFeedback(selectedSession._id, e.target.value);
//           }}
//         />
//       </div> */}

//       {/* TIMETABLE */}
//       <div className="space-y-3">
//         <h2 className="font-semibold text-lg">Your Sessions</h2>

//         <div className="grid md:grid-cols-2 gap-3">
//           {timetable.map(session => (
//             <div
//               key={session._id}
//               onClick={() => handleSelectSession(session)}
//               className={`p-4 rounded border shadow-sm cursor-pointer transition
//                 hover:shadow-md hover:bg-blue-50
//                 ${selectedSession?._id === session._id ? "bg-blue-100 border-blue-400" : ""}`}
//             >
//               <p className="font-medium">{session.subject}</p>
//               <p className="text-sm text-gray-600">
//                 {session.day} — {session.time}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* STUDENTS */}
//       {selectedSession && (
//         <div className="border rounded shadow-sm p-5 space-y-4 bg-white">

//           <h2 className="font-semibold text-lg">
//             Students — {students.length}
//           </h2>

//           {loadingStudents ? (
//             <p>Loading students...</p>
//           ) : students.length === 0 ? (
//             <p>No students found</p>
//           ) : (
//             students.map(student => (
//               <div
//                 key={student._id}
//                 className="flex justify-between items-center border-b py-2"
//               >
//                 <span className="font-medium">{student.name}</span>

//                 <div className="flex gap-4 items-center">

//                   {/* HAPPY */}
//                   <button
//                     onClick={() => updateFeedback(student._id, "happy")}
//                     className={`text-2xl transition ${
//                       feedback[student._id]?.mood === "happy"
//                         ? "scale-125"
//                         : "opacity-60"
//                     }`}
//                   >
//                     😀
//                   </button>

//                   {/* ANGRY */}
//                   <button
//                     onClick={() => updateFeedback(student._id, "angry")}
//                     className={`text-2xl transition ${
//                       feedback[student._id]?.mood === "angry"
//                         ? "scale-125"
//                         : "opacity-60"
//                     }`}
//                   >
//                     😡
//                   </button>

//                   {/* COMMENT */}
//                   <input
//                     type="text"
//                     placeholder="Comment"
//                     className="border rounded px-2 py-1 w-52"
//                     value={feedback[student._id]?.comment ?? ""}
//                     onChange={(e) =>
//                       updateFeedback(student._id, undefined, e.target.value)
//                     }
//                   />
//                 </div>
//               </div>
//             ))
//           )}

//           {students.length > 0 && (
//             <button
//               disabled={loading}
//               onClick={submitFeedback}
//               className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
//             >
//               {loading ? "Submitting..." : "Submit Feedback"}
//             </button>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }


import api from "@/api/api";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Loader2, Smile, Angry } from "lucide-react";

interface TimetableItem {
  _id: string;
  classId: string;
  subject: string;
  day: string;
  time: string;
}

interface Student {
  _id: string;
  name: string;
}

interface FeedbackEntry {
  mood?: "happy" | "angry";
  comment?: string;
}

// ✅ truncate helper
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

export default function TeacherFeedback() {
  const teacherId = localStorage.getItem("teacherId");
  const schoolId = localStorage.getItem("schoolid");

  const [timetable, setTimetable] = useState<TimetableItem[]>([]);
  const [selectedSession, setSelectedSession] = useState<TimetableItem | null>(
    null
  );

  const [students, setStudents] = useState<Student[]>([]);
  const [feedback, setFeedback] = useState<Record<string, FeedbackEntry>>({});
  const [existingFeedback, setExistingFeedback] = useState<
    Record<string, FeedbackEntry>
  >({});

  const [sessionDate, setSessionDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [loading, setLoading] = useState(false);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);

  /* ================= LOAD TIMETABLE ================= */
  useEffect(() => {
    if (!teacherId) return;

    const loadTimetable = async () => {
      try {
        setLoadingSessions(true);
        const res = await api.get(`/timetable/byTeacher/today/${teacherId}`);
        setTimetable(res.data || []);
      } catch (err) {
        console.error(err);
        toast({
          title: "Failed to load sessions",
          variant: "destructive",
        });
      } finally {
        setLoadingSessions(false);
      }
    };

    loadTimetable();
  }, [teacherId]);

  /* ================= LOAD EXISTING FEEDBACK ================= */
  const loadExistingFeedback = async (timetableId: string, date: string) => {
    try {
      const res = await api.get(
        `/feedback?timetableId=${timetableId}&sessionDate=${date}`
      );

      const map: Record<string, FeedbackEntry> = {};
      (res.data?.feedback || []).forEach((f: any) => {
        map[f.studentId] = {
          mood: f.mood,
          comment: f.comment,
        };
      });

      setExistingFeedback(map);
      setFeedback(map); // prefill so user can update
    } catch (err) {
      console.error(err);
      // Not destructive because it can be empty feedback
      setExistingFeedback({});
      setFeedback({});
    }
  };

  /* ================= SELECT SESSION ================= */
  const handleSelectSession = async (session: TimetableItem) => {
    try {
      setSelectedSession(session);
      setFeedback({});
      setExistingFeedback({});
      setStudents([]);
      setLoadingStudents(true);

      const res = await api.get(`/students/class/${session.classId}`);
      setStudents(res.data?.data || []);

      await loadExistingFeedback(session._id, sessionDate);
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to load students",
        variant: "destructive",
      });
    } finally {
      setLoadingStudents(false);
    }
  };

  /* ================= UPDATE FEEDBACK ================= */
  const updateFeedback = (
    studentId: string,
    mood?: "happy" | "angry",
    comment?: string
  ) => {
    setFeedback((prev) => ({
      ...prev,
      [studentId]: {
        mood: mood ?? prev[studentId]?.mood,
        comment: comment ?? prev[studentId]?.comment,
      },
    }));
  };

  /* ================= SUBMIT ================= */
  const submitFeedback = async () => {
    if (!selectedSession) {
      toast({
        title: "Please select a session",
        variant: "destructive",
      });
      return;
    }

    if (students.length === 0) {
      toast({
        title: "No students found for this class",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const payload = {
        timetableId: selectedSession._id,
        sessionDate,
        teacherId,
        schoolId,
        classId: selectedSession.classId,
        students: students.map((s) => ({
          studentId: s._id,
          mood: feedback[s._id]?.mood,
          comment: feedback[s._id]?.comment ?? "",
        })),
      };

      await api.post("/feedback", payload);

      toast({
        title: "Feedback submitted successfully 🎉",
      });

      // reload existing feedback after submit
      await loadExistingFeedback(selectedSession._id, sessionDate);
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Feedback submit failed",
        description: err?.message || "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const isFeedbackAlreadyPresent = Object.keys(existingFeedback).length > 0;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">
          Teacher Session Feedback
        </h1>
        <p className="text-muted-foreground">
          Select a session and record your students&apos; moods and comments.
        </p>
      </div>

      {/* DATE PICKER */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CalendarDays className="w-4 h-4 text-primary" />
            Session Date
          </div>

          <Input
            type="date"
            className="w-full sm:w-56"
            value={sessionDate}
            onChange={(e) => {
              setSessionDate(e.target.value);
              if (selectedSession) {
                loadExistingFeedback(selectedSession._id, e.target.value);
              }
            }}
          />
        </CardContent>
      </Card>

      {/* TIMETABLE */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your Sessions</CardTitle>
        </CardHeader>

        <CardContent>
          {loadingSessions ? (
            <div className="flex items-center justify-center py-8 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Loading sessions...
            </div>
          ) : timetable.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">
              No sessions found for today
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {timetable.map((session) => (
                <div
                  key={session._id}
                  onClick={() => handleSelectSession(session)}
                  className={`p-4 rounded-xl border shadow-sm cursor-pointer transition
                    hover:shadow-md hover:bg-primary/5
                    ${
                      selectedSession?._id === session._id
                        ? "bg-primary/10 border-primary"
                        : ""
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className="font-semibold truncate"
                      title={session.subject}
                    >
                      {truncateText(session.subject, 18)}
                    </p>

                    {selectedSession?._id === session._id && (
                      <Badge className="text-xs">Selected</Badge>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {session.day} — {session.time}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* STUDENTS */}
      {selectedSession && (
        <Card className="shadow-sm">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <CardTitle className="text-lg">
              Students — {students.length}
            </CardTitle>

            {isFeedbackAlreadyPresent && (
              <Badge variant="outline" className="w-fit">
                Already submitted (editable)
              </Badge>
            )}
          </CardHeader>

          <CardContent className="space-y-4">
            {loadingStudents ? (
              <div className="flex items-center justify-center py-8 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Loading students...
              </div>
            ) : students.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No students found
              </p>
            ) : (
              <div className="space-y-3">
                {students.map((student) => {
                  const mood = feedback[student._id]?.mood;

                  return (
                    <div
                      key={student._id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border rounded-xl p-3"
                    >
                      <div className="min-w-0">
                        <p
                          className="font-medium truncate"
                          title={student.name}
                        >
                          {truncateText(student.name, 18)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Student ID: {truncateText(student._id, 12)}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                        {/* HAPPY */}
                        <Button
                          type="button"
                          variant={mood === "happy" ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateFeedback(student._id, "happy")}
                          className="gap-2"
                        >
                          <Smile className="w-4 h-4" />
                          Satisfied
                        </Button>

                        {/* ANGRY */}
                        <Button
                          type="button"
                          variant={mood === "angry" ? "destructive" : "outline"}
                          size="sm"
                          onClick={() => updateFeedback(student._id, "angry")}
                          className="gap-2"
                        >
                          <Angry className="w-4 h-4" />
                          Need Attantion
                        </Button>

                        {/* COMMENT */}
                        <Input
                          placeholder="Comment"
                          className="w-full sm:w-64"
                          value={feedback[student._id]?.comment ?? ""}
                          onChange={(e) =>
                            updateFeedback(student._id, undefined, e.target.value)
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SUBMIT */}
            {students.length > 0 && (
              <div className="pt-2 flex justify-end">
                <Button disabled={loading} onClick={submitFeedback}>
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Feedback"
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
