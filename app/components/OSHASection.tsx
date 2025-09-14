import { FileText, Printer, ShieldCheck } from "lucide-react";

export default function OSHASection() {
  const bullets = [
    "One-click OSHA-ready CSV/PDF: acks with names, timestamps, document titles",
    "Filter by date range, document type, crew, or site",
    "Include signatures and roster snapshots when required",
    "Consistent formatting inspectors can read fast",
  ];
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-2 gap-8 items-start">
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-[#39FF14]" /> OSHA made simple</h3>
          <p className="text-white/80 mb-4">When inspectors show, you shouldn't scramble. SiteSafetyQR keeps orientation, JHAs, toolbox acks and signatures export-ready.</p>
          <ul className="space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#39FF14] mt-0.5" />
                <span className="text-white/80">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h4 className="font-semibold mb-2 flex items-center gap-2"><Printer className="w-5 h-5 text-[#39FF14]" /> Ready to print</h4>
          <div className="space-y-2 text-sm text-white/80">
            <div className="flex justify-between"><span>Orientation Acks — This Week</span><span className="text-[#39FF14] font-semibold">138</span></div>
            <div className="flex justify-between"><span>Toolbox: Fall Protection — Jun</span><span className="text-[#39FF14] font-semibold">92%</span></div>
            <div className="flex justify-between"><span>JHA: Scissor Lift — Last 30d</span><span className="text-[#39FF14] font-semibold">78 acks</span></div>
            <div className="flex justify-between"><span>Signatures Attached</span><span className="text-[#39FF14] font-semibold">Enabled</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}