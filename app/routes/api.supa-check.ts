import { json } from "@remix-run/node";
import { admin } from "~/utils/supabase.server";

export async function loader() {
  const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
  const hasKey = !!process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!hasUrl || !hasKey) return json({ ok:false, hasUrl, hasKey, note:"Supabase env vars not loaded" });
  if (!admin) return json({ ok:false, hasUrl, hasKey, note:"Admin client not initialized" });
  const { data, error } = await admin.from("leads").select("id").limit(1);
  if (error) return json({ ok:false, hasUrl, hasKey, error: error.message });
  return json({ ok:true, hasUrl, hasKey, sample: data?.length ?? 0 });
}