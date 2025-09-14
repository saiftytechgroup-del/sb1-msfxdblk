import { json, type ActionFunctionArgs } from "@remix-run/node";
import { admin } from "~/utils/supabase.server";

export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, { status: 405 });
  }

  let body: Record<string, any> = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const {
    name, email, company, phone,
    role, company_size, active_jobsites,
    plan_interest, problem_text, consent,
    website // honeypot
  } = body;

  if (website) return json({ ok: true });

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return json({ ok: false, error: "Valid email required" }, { status: 400 });
  }
  if (!company || typeof company !== "string") {
    return json({ ok: false, error: "Company is required" }, { status: 400 });
  }
  if (!name || typeof name !== "string") {
    return json({ ok: false, error: "Name is required" }, { status: 400 });
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY || !admin) {
    return json(
      { ok: false, error: "Supabase not configured on server. Check envs and redeploy." },
      { status: 500 }
    );
  }

  try {
    const { error } = await admin.from("leads").insert({
      name, email, company, phone,
      role, company_size, active_jobsites,
      plan_interest, problem_text, consent: !!consent
    });
    if (error) throw error;

    return json({
      ok: true,
      message: "🎉 Congratulations — you're on our Early Access list. We'll reach out as soon as rollout begins."
    });
  } catch (e: any) {
    console.error("[/api/lead] insert failed:", e?.message || e);
    return json({ ok: false, error: e?.message || "Insert failed" }, { status: 500 });
  }
}