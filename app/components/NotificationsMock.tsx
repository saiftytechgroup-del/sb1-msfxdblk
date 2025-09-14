import { Bell, LockKeyhole, Siren } from "lucide-react";

const items = [
  { id:"1", kind:"alert", title:"Roof Access Request", body:"Z. Martinez (Skyline Roofing) is requesting hatch code at ORL-001.", when:"2m ago", action:"Approve Code" },
  { id:"2", kind:"ack", title:"Orientation Acknowledgment", body:"C. Patel completed Orientation at DT-001.", when:"12m ago" },
  { id:"3", kind:"info", title:"Daily Summary Ready", body:"Compliance snapshot for all active sites is available.", when:"1h ago" },
  { id:"4", kind:"alert", title:"Toolbox Talk Overdue", body:"Fall Protection toolbox not published at HB-002.", when:"3h ago" },
];

export default function NotificationsMock() {
  return (
    <div className="card p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2"><Bell className="w-5 h-5 text-[#39FF14]" /> Notifications</h3>
        <span className="text-xs text-white/60">Preview</span>
      </div>
      <div className="space-y-3">
        {items.map((n) => (
          <div key={n.id} className="p-4 rounded-xl bg-black/40 border border-white/10">
            <div className="flex items-center justify-between">
              <div className="font-medium">{n.title}</div>
              <div className="text-xs text-white/60">{n.when}</div>
            </div>
            <div className="text-white/80 text-sm mt-1">{n.body}</div>
            {n.action && (
              <button disabled className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1 rounded-lg bg-[#39FF14] text-black opacity-70 cursor-not-allowed">
                <LockKeyhole className="w-3 h-3" /> {n.action}
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 text-xs text-white/60 flex items-center gap-2">
        <Siren className="w-4 h-4 text-[#F87171]" /> Email/SMS examples are mocked for preview.
      </div>
    </div>
  );
}