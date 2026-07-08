// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import api from "@/api/api";

// export function TeacherNoticePage() {
//   const [notices, setNotices] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNotices = async () => {
//       try {
//         const res = await api.get(
//           `/notices/school/${localStorage.getItem("schoolid")}/teachers`
//         );
//         setNotices(res.data);
//       } catch (err) {
//         console.error("Failed to fetch notices", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNotices();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold">👩‍🏫 Teacher Notices</h1>
//         <p className="text-muted-foreground">
//           Important announcements from the school
//         </p>
//       </div>

//       {/* Loading */}
//       {loading && (
//         <p className="text-center text-gray-500">Loading notices...</p>
//       )}

//       {/* Empty state */}
//       {!loading && notices.length === 0 && (
//         <p className="text-center text-gray-500">
//           No notices available at the moment
//         </p>
//       )}

//       {/* Notices */}
//       <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//         {notices.map((n) => (
//           <Card
//             key={n._id}
//             className="rounded-2xl shadow-md hover:shadow-xl transition-shadow"
//           >
//             <CardContent className="p-6 space-y-3">
//               <div className="flex items-start justify-between">
//                 <h2 className="text-lg font-semibold leading-tight">
//                   {n.title}
//                 </h2>
//                 <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
//                   Notice
//                 </span>
//                 {n.visibleTo === "TEACHERS" && (
//                 <span className="text-xs bg-red-100 text-indigo-700 px-2 py-1 rounded-full ml-1">
//                    Teachers
//                 </span>
//                 )}
//               </div>

//               <p className="text-sm text-gray-600 line-clamp-3">
//                 {n.content}
//               </p>

//               {n.attachment && (
//                 <Button
//                   variant="outline"
//                   className="mt-2"
//                   onClick={() => window.open(n.attachment, "_blank")}
//                 >
//                   📎 View Attachment
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import api from "@/api/api";

export function TeacherNoticePage() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [openingId, setOpeningId] = useState<string | null>(null);

  const truncateText = (text: any, maxLen = 10) => {
    if (!text) return "";
    const str = String(text);
    return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
  };

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get(
          `/notices/school/${localStorage.getItem("schoolid")}/teachers`
        );
        setNotices(res.data || []);
      } catch (err) {
        console.error("Failed to fetch notices", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  const handleOpenAttachment = (notice: any) => {
    if (!notice?.attachment) return;

    // prevent double click
    if (openingId === notice._id) return;

    setOpeningId(notice._id);

    try {
      window.open(notice.attachment, "_blank");
    } finally {
      setTimeout(() => setOpeningId(null), 600);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">👩‍🏫 Teacher Notices</h1>
        <p className="text-muted-foreground text-sm sm:text-base mt-1">
          Important announcements from the school
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-500 py-10">
          Loading notices...
        </p>
      )}

      {/* Empty state */}
      {!loading && notices.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No notices available at the moment
        </p>
      )}

      {/* Notices */}
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {notices.map((n) => (
          <Card
            key={n._id}
            className="rounded-2xl shadow-md hover:shadow-xl transition-shadow"
          >
            <CardContent className="p-5 sm:p-6 space-y-3">
              {/* Title + Tags */}
              <div className="flex items-start justify-between gap-3">
                <h2
                  className="text-base sm:text-lg font-semibold leading-tight break-words flex-1"
                  title={n.title}
                >
                  {truncateText(n.title, 20)}
                </h2>

                <div className="flex flex-wrap gap-1 justify-end">
                  <span className="text-[10px] sm:text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                    Notice
                  </span>

                  {n.visibleTo === "TEACHERS" && (
                    <span className="text-[10px] sm:text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                      Teachers
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <p
                className="text-sm text-gray-600 leading-relaxed"
                title={n.content}
              >
                {truncateText(n.content, 80)}
              </p>

              {/* Attachment */}
              {n.attachment && (
                <Button
                  variant="outline"
                  className="mt-2 w-full sm:w-auto"
                  disabled={openingId === n._id}
                  onClick={() => handleOpenAttachment(n)}
                >
                  {openingId === n._id ? "Opening..." : "📎 View Attachment"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
