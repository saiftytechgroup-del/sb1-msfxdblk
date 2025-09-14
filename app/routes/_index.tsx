import { QrCode } from "lucide-react";
import Hero from "~/components/Hero";
import HowItWorks from "~/components/HowItWorks";
import PainSolution from "~/components/PainSolution";
import AnalyticsMock from "~/components/AnalyticsMock";
import NotificationsMock from "~/components/NotificationsMock";
import OSHASection from "~/components/OSHASection";
import AdminReports from "~/components/AdminReports";
import Pricing from "~/components/Pricing";
import LeadForm from "~/components/LeadForm";

export default function Index() {
  return (
    <main>
      <nav className="fixed top-0 w-full z-50 bg-[#0B0F14]/80 backdrop-blur border-b border-white/10">
        <div className="container h-14 flex items-center justify-between">
          <div className="flex items-center gap-2"><QrCode className="w-6 h-6 text-[#39FF14]" /><span className="font-semibold">SiteSafetyQR</span></div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:text-[#39FF14]">How it Works</a>
            <a href="#pricing" className="hover:text-[#39FF14]">Pricing</a>
            <a href="#signup" className="btn btn-primary">Get Started</a>
          </div>
        </div>
      </nav>

      <Hero />
      <div className="section-alt">
        <HowItWorks />
      </div>
      <PainSolution />

      <section className="section section-alt">
        <div className="container grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><AnalyticsMock /></div>
          <div><NotificationsMock /></div>
        </div>
      </section>

      <OSHASection />
      <div className="section-alt">
        <AdminReports />
      </div>
      <Pricing />

      <section id="signup" className="section section-alt">
        <div className="container">
          <div className="card p-6 md:p-10">
            <h2 className="h2 mb-3">Start your SiteSafetyQR rollout</h2>
            <p className="lead mb-6">Lock Early-Bird pricing today. We'll notify you when rollout begins.</p>
            <LeadForm />
          </div>
        </div>
      </section>

      <footer className="section pt-0">
        <div className="container text-sm text-white/60">© {new Date().getFullYear()} SiteSafetyQR — All rights reserved.</div>
      </footer>
    </main>
  );
}