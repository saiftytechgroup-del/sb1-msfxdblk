import { ArrowRight, BarChart3, FileCheck2, Lock, QrCode } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative section pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(57,255,20,0.12),transparent_60%)] pointer-events-none" />
      <div className="container relative">
        <div className="mb-4"><span className="badge">Early Access Open</span></div>
        <h1 className="h1 mb-4 text-center">
          One QR code. <span className="text-[#39FF14]">Site-wide safety</span>—handled.
        </h1>
        <p className="lead max-w-3xl mx-auto text-center">
          Post one QR at the gate → <b>PIN verifies the jobsite</b> → workers see <b>only that site's</b> orientation,
          JHAs, toolbox talks, SDS and policies. <b>No app downloads</b>, no user accounts, instant compliance.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#signup" className="btn btn-primary inline-flex items-center gap-2">
            Get Early Access <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#how" className="btn border border-white/20 hover:bg-white/5">How it Works</a>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-sm text-white/80">
          <div className="card p-3 flex items-center gap-2 justify-center"><Lock className="w-4 h-4 text-[#39FF14]" /> No logins for field</div>
          <div className="card p-3 flex items-center gap-2 justify-center"><FileCheck2 className="w-4 h-4 text-[#39FF14]" /> Timestamped acknowledgments</div>
          <div className="card p-3 flex items-center gap-2 justify-center"><BarChart3 className="w-4 h-4 text-[#39FF14]" /> 2-minute audit exports</div>
        </div>
      </div>
    </section>
  );
}