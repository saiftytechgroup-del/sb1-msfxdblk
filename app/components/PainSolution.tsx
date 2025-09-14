import { Check, XCircle } from "lucide-react";

export default function PainSolution() {
  const pains = [
    "Safety docs scattered across email, clipboards, and file servers",
    "Field forced to download vendor apps and create accounts",
    "Slow, manual roll-ups for OSHA or corporate meetings",
    "Subs miss orientation or the latest Toolbox talk",
  ];
  const gains = [
    "QR at the gate → everyone sees the right site instantly",
    "No apps, no logins — scan + PIN and go",
    "Digital acks (name + timestamp) keep records audit-ready",
    "One-click CSV/PDF for OSHA, executives, and owners",
  ];
  return (
    <section className="section">
      <div className="container grid lg:grid-cols-2 gap-8 items-start">
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4 text-red-400">The current reality</h3>
          <ul className="space-y-3">
            {pains.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-400 mt-0.5" />
                <span className="text-white/80">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6 border-[#39FF14]/30">
          <h3 className="text-xl font-bold mb-4 text-[#39FF14]">The SiteSafetyQR solution</h3>
          <ul className="space-y-3">
            {gains.map((g) => (
              <li key={g} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#39FF14] mt-0.5" />
                <span className="text-white/90">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}