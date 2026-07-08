// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import api from "@/api/api";


// export function StaffNoticePage() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [attachment, setAttachment] = useState("");
//   const [visibleTo, setVisibleTo] = useState("TEACHERS_STUDENTS");
//   const [loading, setLoading] = useState(false);

//   const [notices, setNotices] = useState([]);
//   const [loadingNotices, setLoadingNotices] = useState(true);

//   const staffId = localStorage.getItem("staffId");
//   const schoolId = localStorage.getItem("schoolid");

//   // Submit new notice
//   const submitNotice = async () => {
//     try {
//       setLoading(true);
//       await api.post("/notices", { title, content, attachment, visibleTo, schoolId, staffId });
//       setTitle("");
//       setContent("");
//       setAttachment("");
//       alert("Notice published successfully");
//       fetchNotices(); // Refresh list after publishing
//     } catch (err) {
//       alert("Failed to publish notice");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch all notices for this school
//   const fetchNotices = async () => {
//     try {
//       setLoadingNotices(true);
//       const res = await api.get(`/notices/school/${schoolId}/teachers`);
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Failed to fetch notices", err);
//     } finally {
//       setLoadingNotices(false);
//     }
//   };

//   useEffect(() => {
//     fetchNotices();
//   }, []);

//   return (
//     <div className="min-h-screen flex flex-col items-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 space-y-10">
//       {/* Form */}
//       <Card className="w-full max-w-xl rounded-2xl shadow-xl">
//         <div className="rounded-t-2xl bg-gradient-to-br from-indigo-50 to-purple-100 p-5">
//           <h1 className="text-2xl font-bold text-black">📢 Create Notice</h1>
//           <p className="text-indigo-400 text-sm">
//             Share important updates with teachers and students
//           </p>
//         </div>

//         <CardContent className="space-y-5 p-6">
//           <div className="space-y-1">
//             <label className="text-sm font-medium">Notice Title</label>
//             <input
//               className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               placeholder="Enter notice title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//             />
//           </div>

//           <div className="space-y-1">
//             <label className="text-sm font-medium">Notice Content</label>
//             <textarea
//               rows={4}
//               className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               placeholder="Write the notice details here..."
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//             />
//           </div>

//           <div className="space-y-1">
//             <label className="text-sm font-medium">Attachment (optional)</label>
//             <input
//               className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               placeholder="Image / PDF URL"
//               value={attachment}
//               onChange={(e) => setAttachment(e.target.value)}
//             />
//             <p className="text-xs text-muted-foreground">
//               Supported formats: image or PDF
//             </p>
//           </div>

//           <div className="space-y-1">
//             <label className="text-sm font-medium">Visible To</label>
//             <select
//               className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               value={visibleTo}
//               onChange={(e) => setVisibleTo(e.target.value)}
//             >
//               <option value="TEACHERS">Teachers Only</option>
//               <option value="TEACHERS_STUDENTS">Teachers & Students</option>
//             </select>
//           </div>

//           <Button
//             className="w-full rounded-xl text-base"
//             onClick={submitNotice}
//             disabled={loading || !title || !content}
//           >
//             {loading ? "Publishing..." : "🚀 Publish Notice"}
//           </Button>
//         </CardContent>
//       </Card>

//       {/* Notices List */}
//       <div className="w-full max-w-4xl space-y-6">
//         <h2 className="text-2xl font-bold">📄 All Notices</h2>
//         {loadingNotices && <p className="text-gray-500 text-center">Loading notices...</p>}
//         {!loadingNotices && notices.length === 0 && (
//           <p className="text-gray-500 text-center">No notices found</p>
//         )}
//         <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//           {notices.map((n) => (
//             <Card
//               key={n._id}
//               className="rounded-2xl shadow-md hover:shadow-xl transition-shadow"
//             >
//               <CardContent className="p-6 space-y-3">
//                 <div className="flex items-start justify-between gap-2">
//                   <h3 className="text-lg font-semibold">{n.title}</h3>
//                   {n.visibleTo === "TEACHERS" && (
//                     <span className="text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
//                       Teachers
//                     </span>
//                   )}
//                 </div>
//                 <p className="text-sm text-gray-600 line-clamp-3">{n.content}</p>
//                 {n.attachment && (
//                   <Button
//                     variant="outline"
//                     className="mt-2"
//                     onClick={() => window.open(n.attachment, "_blank")}
//                   >
//                     📎 View Attachment
//                   </Button>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import api from "@/api/api";

export function StaffNoticePage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [attachment, setAttachment] = useState("");
  const [visibleTo, setVisibleTo] = useState("TEACHERS_STUDENTS");
  const [loading, setLoading] = useState(false);

  const [notices, setNotices] = useState<any[]>([]);
  const [loadingNotices, setLoadingNotices] = useState(true);

  // prevent double click per card (attachment open)
  const [openingAttachmentId, setOpeningAttachmentId] = useState<string | null>(
    null
  );

  const staffId = localStorage.getItem("staffId");
  const schoolId = localStorage.getItem("schoolid");

  // ========= UI HELPERS =========
  const truncate = (text?: string, len = 10) =>
    text && text.length > len ? text.substring(0, len) + "..." : text;

  const canPublish = useMemo(() => {
    return Boolean(title.trim() && content.trim() && !loading);
  }, [title, content, loading]);

  // Submit new notice
  const submitNotice = async () => {
    if (loading) return; // avoid double tap

    try {
      setLoading(true);
      await api.post("/notices", {
        title,
        content,
        attachment,
        visibleTo,
        schoolId,
        staffId,
      });

      setTitle("");
      setContent("");
      setAttachment("");

      alert("Notice published successfully");
      fetchNotices(); // Refresh list after publishing
    } catch (err) {
      alert("Failed to publish notice");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all notices for this school
  const fetchNotices = async () => {
    try {
      setLoadingNotices(true);
      const res = await api.get(`/notices/school/${schoolId}/teachers`);
      setNotices(res.data);
    } catch (err) {
      console.error("Failed to fetch notices", err);
    } finally {
      setLoadingNotices(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 bg-gradient-to-br from-slate-50 to-slate-100 space-y-10">
      {/* Form */}
      <Card className="w-full max-w-xl rounded-2xl shadow-xl">
        <div className="rounded-t-2xl bg-gradient-to-br from-indigo-50 to-purple-100 p-5">
          <h1 className="text-2xl font-bold text-black">📢 Create Notice</h1>
          <p className="text-indigo-400 text-sm">
            Share important updates with teachers and students
          </p>
        </div>

        <CardContent className="space-y-5 p-5 sm:p-6">
          <div className="space-y-1">
            <label className="text-sm font-medium">Notice Title</label>
            <input
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter notice title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
            />
            <p className="text-xs text-muted-foreground">
              {title.length}/120
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Notice Content</label>
            <textarea
              rows={4}
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Write the notice details here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Attachment (optional)</label>
            <input
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Image / PDF URL"
              value={attachment}
              onChange={(e) => setAttachment(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Supported formats: image or PDF
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Visible To</label>
            <select
              className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={visibleTo}
              onChange={(e) => setVisibleTo(e.target.value)}
            >
              <option value="TEACHERS">Teachers Only</option>
              <option value="TEACHERS_STUDENTS">Teachers & Students</option>
            </select>
          </div>

          <Button
            className="w-full rounded-xl text-base"
            onClick={submitNotice}
            disabled={!canPublish}
          >
            {loading ? "Publishing..." : "🚀 Publish Notice"}
          </Button>
        </CardContent>
      </Card>

      {/* Notices List */}
      <div className="w-full max-w-4xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold">📄 All Notices</h2>
          <Button
            variant="outline"
            onClick={fetchNotices}
            disabled={loadingNotices}
            className="w-full sm:w-auto"
          >
            {loadingNotices ? "Refreshing..." : "Refresh"}
          </Button>
        </div>

        {loadingNotices && (
          <p className="text-gray-500 text-center">Loading notices...</p>
        )}

        {!loadingNotices && notices.length === 0 && (
          <p className="text-gray-500 text-center">No notices found</p>
        )}

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {notices.map((n: any) => (
            <Card
              key={n._id}
              className="rounded-2xl shadow-md hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-5 sm:p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold break-words">
                    {truncate(n.title, 18)}
                  </h3>

                  {n.visibleTo === "TEACHERS" && (
                    <span className="shrink-0 text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                      Teachers
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 break-words">
                  {truncate(n.content, 60)}
                </p>

                {n.attachment && (
                  <Button
                    variant="outline"
                    className="mt-2 w-full"
                    disabled={openingAttachmentId === n._id}
                    onClick={() => {
                      if (openingAttachmentId) return;
                      setOpeningAttachmentId(n._id);

                      try {
                        window.open(n.attachment, "_blank");
                      } finally {
                        // small delay so user can't spam click quickly
                        setTimeout(() => setOpeningAttachmentId(null), 600);
                      }
                    }}
                  >
                    {openingAttachmentId === n._id
                      ? "Opening..."
                      : "📎 View Attachment"}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
