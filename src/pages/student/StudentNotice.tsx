// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import api from "@/api/api";

// export function StudentNoticePage() {
//   const [notices, setNotices] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNotices = async () => {
//       try {
//         const res = await api.get(
//           `/notices/school/${localStorage.getItem("schoolid")}/students`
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
//         <h1 className="text-3xl font-bold">🎓 Student Notices</h1>
//         <p className="text-muted-foreground">
//           Important announcements from the school
//         </p>
//       </div>

//       {/* Loading */}
//       {loading && <p className="text-center text-gray-500">Loading notices...</p>}

//       {/* Empty state */}
//       {!loading && notices.length === 0 && (
//         <p className="text-center text-gray-500">No notices available at the moment</p>
//       )}

//       {/* Notices */}
//       <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//         {notices.map((n) => (
//           <Card
//             key={n._id}
//             className="rounded-2xl shadow-md hover:shadow-xl transition-shadow"
//           >
//             <CardContent className="p-6 space-y-3">
//               <div className="flex items-start justify-between gap-2">
//                 <h2 className="text-lg font-semibold leading-tight">{n.title}</h2>

//                 {n.visibleTo === "TEACHERS" && (
//                   <span className="text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
//                     Teachers Only
//                   </span>
//                 )}
//               </div>

//               <p className="text-sm text-gray-600 line-clamp-3">{n.content}</p>

//               {n.attachment && (
//                 <Button
//                   variant="outline"
//                   className="mt-2"
//                   onClick={() => window.open(n.attachment, "_blank")}
//                 >
//                   📎 Open Attachment
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import api from "@/api/api";
import { Loader2, Paperclip } from "lucide-react";

// ✅ truncate helper: string(0,10)+"..."
const truncateText = (text: any, maxLen = 10) => {
  if (!text) return "";
  const str = String(text);
  return str.length > maxLen ? str.substring(0, maxLen) + "..." : str;
};

export function StudentNoticePage() {
  const [notices, setNotices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ prevents double taps on attachment open
  const [openingId, setOpeningId] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get(
          `/notices/school/${localStorage.getItem("schoolid")}/students`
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

  // Optional: sort latest first (if backend returns createdAt)
  const sortedNotices = useMemo(() => {
    return [...notices].sort((a: any, b: any) => {
      const da = new Date(a?.createdAt || 0).getTime();
      const db = new Date(b?.createdAt || 0).getTime();
      return db - da;
    });
  }, [notices]);

  const handleOpenAttachment = async (notice: any) => {
    if (!notice?.attachment) return;

    // prevent double click
    if (openingId === notice._id) return;

    try {
      setOpeningId(notice._id);
      window.open(notice.attachment, "_blank", "noopener,noreferrer");
    } finally {
      setTimeout(() => setOpeningId(null), 600); // small cooldown
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">🎓 Student Notices</h1>
        <p className="text-muted-foreground mt-1">
          Important announcements from the school
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="h-7 w-7 animate-spin mb-3" />
          <p className="text-sm">Loading notices...</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && sortedNotices.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 font-medium">
            No notices available at the moment
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Please check back later.
          </p>
        </div>
      )}

      {/* Notices */}
      {!loading && sortedNotices.length > 0 && (
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {sortedNotices.map((n: any) => (
            <Card
              key={n._id}
              className="rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
            >
              <CardContent className="p-5 sm:p-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  {/* Title truncated */}
                  <h2
                    className="text-base sm:text-lg font-semibold leading-tight break-words"
                    title={n.title}
                  >
                    {truncateText(n.title, 25)}
                  </h2>

                  {n.visibleTo === "TEACHERS" && (
                    <span className="text-[10px] sm:text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full flex-shrink-0">
                      Teachers Only
                    </span>
                  )}
                </div>

                {/* Content truncated */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {truncateText(n.content, 120)}
                </p>

                {/* Attachment */}
                {n.attachment && (
                  <Button
                    variant="outline"
                    className="w-full mt-2"
                    disabled={openingId === n._id}
                    onClick={() => handleOpenAttachment(n)}
                  >
                    {openingId === n._id ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Opening...
                      </>
                    ) : (
                      <>
                        <Paperclip className="mr-2 h-4 w-4" />
                        Open Attachment
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
