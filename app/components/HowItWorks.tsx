import { ClipboardCheck, FileCheck2, QrCode, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: QrCode,
    t: "Print a QR poster",
    d: "Each jobsite has a unique hub URL. Workers scan with any phone camera."
  },
  {
    icon: ShieldCheck,
    t: "PIN-gated access",
    d: "Supervisor shares a site PIN. PIN sets a secure cookie for the shift."
  },
  {
    icon: FileCheck2,
    t: "Complete & acknowledge",
    d: "Orientation / JHAs / Toolbox → digital acks with name + timestamp."
  },
  {
    icon: ClipboardCheck,
    t: "Export ready",
    d: "Inspector-friendly CSV/PDF in under two minutes."
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section">
      <div className="container">
        <h2 className="h2 mb-10 text-center">How it works</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="card p-6 hover:border-[#39FF14]/40 transition-colors">
              <Icon className="w-8 h-8 text-[#39FF14] mb-3" />
              <div className="font-semibold mb-1">{t}</div>
              <div className="text-white/80 text-sm">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}