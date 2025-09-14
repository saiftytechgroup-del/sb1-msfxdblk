import { CalendarRange, FileSpreadsheet, Users } from "lucide-react";

export default function AdminReports() {
  const rows = [
    { k: "Weekly Compliance Snapshot", v: "By site + doc type" },
    { k: "Training Completion", v: "Orientation, Fall Protection, HazCom…" },
    { k: "Attendance / Roster", v: "Digital sign-ins & acknowledgments" },
    { k: "Incident Log (basic)", v: "Attach photos & notes" },
    { k: "Executive Roll-ups", v: "Highlights for owner meetings" },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="card p-6">
          <h3 className="h2 mb-4">Reports your admins actually use</h3>
          <p className="text-white/80 mb-6 max-w-3xl">
            Beyond OSHA, safety leaders need fast status for stand-ups and steering committees. SiteSafetyQR gives you
            clean summaries and exports so decisions happen with fresh data.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-black/40 rounded-lg p-5 border border-white/10">
              <div className="font-semibold mb-2 flex items-center gap-2"><CalendarRange className="w-5 h-5 text-[#39FF14]" /> Time-boxed views</div>
              <div className="text-white/70 text-sm">Last 7/30 days, custom ranges, or by shift.</div>
            </div>
            <div className="bg-black/40 rounded-lg p-5 border border-white/10">
              <div className="font-semibold mb-2 flex items-center gap-2"><Users className="w-5 h-5 text-[#39FF14]" /> Crew context</div>
              <div className="text-white/70 text-sm">Break out by subcontractor, foreman, or task.</div>
            </div>
            <div className="bg-black/40 rounded-lg p-5 border border-white/10">
              <div className="font-semibold mb-2 flex items-center gap-2"><FileSpreadsheet className="w-5 h-5 text-[#39FF14]" /> Export anywhere</div>
              <div className="text-white/70 text-sm">CSV for sheets, PDF for meetings, images for slides.</div>
            </div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm">
            {rows.map((r) => (
              <div key={r.k} className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
                <span className="text-white/80">{r.k}</span>
                <span className="text-white/60">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}