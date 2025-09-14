export default function Pricing() {
  const plans = [
    { name: "Starter", price: 99, bullets: ["1 hub","Unlimited scans & acks","Uploads","Audit export"], tag: "" },
    { name: "Pro", price: 199, bullets: ["Template library","Branding","PIN rotation","Today's Pack","Basic score","Roof Access (beta)"], tag: "Most Popular" },
    { name: "Enterprise", price: 399, bullets: ["Unlimited sites/teams","SSO","Advanced reporting","Enterprise controls & support","Roof Access (beta)"], tag: "" },
  ];
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2 className="h2 mb-3">Pricing</h2>
        <p className="lead mb-8">Early-Bird: <span className="text-[#39FF14] font-semibold">20% off</span> first 6 months (applied at rollout).</p>
        <div className="grid md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <div key={p.name} className={`card p-6 relative ${p.name==='Pro' ? 'ring-2 ring-[#F2C94C]' : ''}`}>
              {p.tag && <div className="absolute -top-3 right-4 badge bg-[#F2C94C] text-black border-0">Most Popular</div>}
              <div className="text-xl font-bold mb-1">{p.name}</div>
              <div className="text-3xl font-extrabold mb-4">${p.price}<span className="text-base font-semibold text-white/60">/site/mo</span></div>
              <ul className="space-y-2 mb-6 text-white/80">{p.bullets.map((b) => <li key={b}>• {b}</li>)}</ul>
              <a href="/?plan=${p.name.toLowerCase()}#signup" className="btn btn-primary w-full">Get Early Access</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}