import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Loader2, CalendarDays, Search } from "lucide-react";
import api from "@/api/api";

type AttendanceRow = {
  _id: string;
  date: string;
  status: "IN" | "OUT";
  distanceMeters: number;
  createdAtTime: string;
  teacherId: {
    _id: string;
    name: string;
    email?: string;
  };
};

export default function StaffTeacherAttendance() {
  const schoolId = localStorage.getItem("schoolid");

  const [tab, setTab] = useState<"today" | "past">("today");

  const [todayData, setTodayData] = useState<AttendanceRow[]>([]);
  const [pastData, setPastData] = useState<AttendanceRow[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  // date range
  const [from, setFrom] = useState(() => new Date().toISOString().split("T")[0]);
  const [to, setTo] = useState(() => new Date().toISOString().split("T")[0]);

  const filteredToday = useMemo(() => {
    return todayData.filter((x) => {
      const name = x.teacherId?.name?.toLowerCase() || "";
      const email = x.teacherId?.email?.toLowerCase() || "";
      return name.includes(search.toLowerCase()) || email.includes(search.toLowerCase());
    });
  }, [todayData, search]);

  const filteredPast = useMemo(() => {
    return pastData.filter((x) => {
      const name = x.teacherId?.name?.toLowerCase() || "";
      const email = x.teacherId?.email?.toLowerCase() || "";
      return name.includes(search.toLowerCase()) || email.includes(search.toLowerCase());
    });
  }, [pastData, search]);

  async function loadToday() {
    if (!schoolId) return;

    try {
      setLoading(true);
      const res = await api.get(`/staff/teacher-attendance/today?schoolId=${schoolId}`);
      setTodayData(res.data || []);
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to load today attendance", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function loadPast() {
    if (!schoolId) return;

    try {
      setLoading(true);
      const res = await api.get(
        `/staff/teacher-attendance/range?schoolId=${schoolId}&from=${from}&to=${to}`
      );
      setPastData(res.data || []);
    } catch (err) {
      console.error(err);
      toast({ title: "Failed to load past attendance", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadToday();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Teacher Attendance</h1>
          <p className="text-sm text-muted-foreground">
            View today’s check-ins and past attendance records
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={tab === "today" ? "default" : "outline"}
            onClick={() => {
              setTab("today");
              loadToday();
            }}
          >
            Today
          </Button>

          <Button
            variant={tab === "past" ? "default" : "outline"}
            onClick={() => setTab("past")}
          >
            Past
          </Button>
        </div>
      </div>

      {/* SEARCH */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 w-full sm:w-80">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search teacher name or email..."
            />
          </div>

          {tab === "past" && (
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-muted-foreground" />
                <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-muted-foreground" />
                <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
              </div>

              <Button onClick={loadPast} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Fetch"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* TABLE */}
      <Card>
        <CardHeader>
          <CardTitle>
            {tab === "today" ? "Today Attendance" : "Past Attendance"}
          </CardTitle>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-10 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Loading attendance...
            </div>
          ) : (tab === "today" ? filteredToday : filteredPast).length === 0 ? (
            <p className="text-center text-muted-foreground py-10">
              No attendance records found
            </p>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="p-3">Teacher</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Time</th>
                    <th className="p-3">Distance</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {(tab === "today" ? filteredToday : filteredPast).map((r) => (
                    <tr key={r._id} className="border-b hover:bg-muted/30">
                      <td className="p-3 font-medium">{r.teacherId?.name || "-"}</td>
                      <td className="p-3 text-muted-foreground">{r.teacherId?.email || "-"}</td>
                      <td className="p-3">{r.date}</td>
                      <td className="p-3">{r.createdAtTime || "-"}</td>
                      <td className="p-3">{r.distanceMeters ?? 0} m</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            r.status === "IN"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
