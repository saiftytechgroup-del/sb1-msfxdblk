import { BookOpen, Globe, TrendingUp, CheckCircle, Clock, AlertCircle } from "lucide-react";

function Donut({ value = 87 }: { value?: number }) {
  const size = 120;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} stroke="#1f2937" strokeWidth={stroke} fill="none" />
      <circle
        cx={size/2} cy={size/2} r={r}
        stroke="#39FF14" strokeWidth={stroke} fill="none"
        strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
      />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="fill-white text-xl font-bold">{value}%</text>
    </svg>
  );
}

export default function AnalyticsMock() {
  const tiles = [
    { label: "Total Scans Today", value: "2,847", sub: "↑ 12% vs yesterday" },
    { label: "Compliance Rate", value: "94%", sub: "↑ 3% this week" },
    { label: "Avg. Report Time", value: "47s", sub: "↓ 23s faster" },
    { label: "Active Sites", value: "15", sub: "2 need attention", gold: true },
  ];
  const trend = [78,82,80,84,86,89,90,92,94];
  const trainings = [
    { label: "Site Orientation", pct: 94 },
    { label: "Fall Protection", pct: 89 },
    { label: "Hazard Communication", pct: 76 },
    { label: "Equipment Safety", pct: 91 },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="h2 mb-3">Data-Driven Safety Intelligence</h2>
          <p className="lead">Turn scattered safety interactions into real-time metrics your team actually uses.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {tiles.map((t) => (
            <div key={t.label} className="bg-black/40 rounded-lg p-4 text-center border border-[#39FF14]/20">
              <div className="text-3xl font-bold text-[#39FF14] mb-1">{t.value}</div>
              <div className="text-sm text-white/70">{t.label}</div>
              <div className={t.gold ? "text-xs text-[#F2C94C] mt-1" : "text-xs text-[#39FF14] mt-1"}>{t.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-black/40 rounded-lg p-6 border border-gray-700/50">
            <h4 className="text-lg font-semibold mb-4 flex items-center"><TrendingUp className="w-5 h-5 text-[#39FF14] mr-2" /> Compliance Overview</h4>
            <div className="flex items-center gap-6">
              <Donut value={87} />
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between w-48">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#39FF14]" />
                    <span className="text-white/80">Completed</span>
                  </div>
                  <span className="font-semibold">87%</span>
                </div>
                <div className="flex items-center justify-between w-48">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#F2C94C]" />
                    <span className="text-white/80">Pending</span>
                  </div>
                  <span className="font-semibold">10%</span>
                </div>
                <div className="flex items-center justify-between w-48">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <span className="text-white/80">Overdue</span>
                  </div>
                  <span className="font-semibold">3%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/40 rounded-lg p-6 border border-gray-700/50">
            <h4 className="text-lg font-semibold mb-4 flex items-center"><Globe className="w-5 h-5 text-[#39FF14] mr-2" /> Site Performance</h4>
            <div className="space-y-3">
              {[
                { name: "Downtown Tower", code: "DT-001", pct: "98%", color: "#39FF14" },
                { name: "Harbor Bridge", code: "HB-002", pct: "87%", color: "#F2C94C" },
                { name: "Metro Station", code: "MS-003", pct: "95%", color: "#39FF14" },
                { name: "Office Complex", code: "OC-004", pct: "72%", color: "red" },
              ].map((s) => (
                <div key={s.code} className="flex items-center justify-between p-2 bg-gray-800/50 rounded">
                  <div>
                    <div className="font-medium text-sm">{s.name}</div>
                    <div className="text-xs text-white/60">Site Code: {s.code}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-sm font-semibold" style={{ color: s.color }}>{s.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black/40 rounded-lg p-6 border border-gray-700/50">
            <h4 className="text-lg font-semibold mb-4 flex items-center"><BookOpen className="w-5 h-5 text-[#39FF14] mr-2" /> Training Completion</h4>
            <div className="space-y-4">
              {trainings.map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{row.label}</span><span className="text-[#39FF14]">{row.pct}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="h-2 rounded-full bg-[#39FF14]" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}