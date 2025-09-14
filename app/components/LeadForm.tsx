import { useMemo, useState } from "react";

export default function LeadForm() {
  const [ok, setOk] = useState<boolean|null>(null);
  const [err, setErr] = useState<string|undefined>();
  const [loading, setLoading] = useState(false);
  const plan = useMemo(() => (typeof window === "undefined" ? "" : (new URL(window.location.href).searchParams.get("plan") || "")), []);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setOk(null); setErr(undefined); setLoading(true);
    const fd = new FormData(e.currentTarget); fd.append("plan_interest", plan);
    try {
      const res = await fetch("/api/lead", { method:"POST", headers:{ "content-type":"application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
      const j = await res.json(); setOk(j.ok ?? res.ok); setErr(j.error);
    } catch (e:any) { setOk(false); setErr(e.message || "Network error"); }
    finally { setLoading(false); }
  }
  if (ok) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="text-lg">🎉 Congratulations — you're on our Early Access list.</div>
        <div className="text-white/80">We'll reach out as soon as rollout begins.</div>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
      <input name="website" className="hidden" />
      <div className="grid md:grid-cols-2 gap-4">
        <input name="name" placeholder="Full name*" required className="px-4 py-3 rounded-xl bg-white/10 border border-white/10" />
        <input name="email" type="email" placeholder="Work email*" required className="px-4 py-3 rounded-xl bg-white/10 border border-white/10" />
        <input name="company" placeholder="Company*" required className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 md:col-span-2" />
        <input name="phone" placeholder="Phone (optional)" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10 md:col-span-2" />
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <select name="role" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10">
          <option>Safety Manager</option><option>Project Manager</option><option>Superintendent</option>
          <option>GC</option><option>Subcontractor</option><option>Safety Consultant</option><option>Other</option>
        </select>
        <select name="company_size" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10">
          <option>1–10</option><option>11–50</option><option>51–200</option><option>201–1000</option><option>1000+</option>
        </select>
        <select name="active_jobsites" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10">
          <option>1</option><option>2–3</option><option>4–10</option><option>11–25</option><option>26+</option>
        </select>
      </div>
      <textarea name="problem_text" rows={3} placeholder="What problem are you trying to solve? (optional)" className="px-4 py-3 rounded-xl bg-white/10 border border-white/10"></textarea>
      <label className="inline-flex items-center gap-2 text-white/80"><input name="consent" type="checkbox" required /> I agree to the Terms and Privacy Policy</label>
      <button disabled={loading} className="btn btn-primary">{loading ? "Submitting…" : "Join Early Access"}</button>
      {err && <div className="text-red-300">{err}</div>}
    </form>
  );
}