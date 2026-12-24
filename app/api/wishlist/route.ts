import { createClient } from "@supabase/supabase-js";
import { validate } from "@/lib/validate";

// Server only. These names must never start with NEXT_PUBLIC_.
const SUPABASE_URL = process.env.SUPABASE_URL;
// This key can only ADD to the wishlist (see supabase-wishlist.sql). It can never read, change or delete it.
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

// Simple limit on repeated tries: 5 per 10 minutes per visitor.
// It lives in server memory, so on serverless hosting it is per instance: a speed bump, not a wall.
// The unique email index in the database is what really stops duplicates.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRIES = 5;
const tries = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  const recent = (tries.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  tries.set(key, recent);
  if (tries.size > 5000) {
    for (const [k, v] of tries) if (v.every((t) => now - t >= WINDOW_MS)) tries.delete(k);
  }
  return recent.length > MAX_TRIES;
}

const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Only accept small JSON bodies from our own page.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Please try again." }, 415);
  }
  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch {}
    if (host !== request.headers.get("host")) return json({ error: "Please try again." }, 403);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (limited(ip)) {
    return json({ error: "Too many tries. Please wait a few minutes and try again." }, 429);
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 4000) return json({ error: "Please try again." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "Please try again." }, 400);
  }

  // Hidden trap: people never see it, bots tick it. Never pretend it worked: a real person must not be lost silently.
  if (body.trap === true) {
    console.warn("Wishlist: trap was ticked.");
    return json({ error: "Please press the button once more." }, 400);
  }

  const { ok, errors, data } = validate({
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    dial: String(body.dial ?? ""),
    phone: String(body.phone ?? ""),
    country: String(body.country ?? ""),
    product: String(body.product ?? ""),
  });
  if (!ok) return json({ error: "Please check the highlighted fields.", errors }, 422);

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error("Wishlist: SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY is missing.");
    return json({ error: "Something went wrong on our side. Please try again later." }, 500);
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("wishlist").insert(data);

  // 23505 = this email is already on the list. Say so clearly (the owner's choice).
  if (error?.code === "23505") {
    return json({
      errors: { email: "This email is already on the list. We'll notify you once we launch." },
    }, 409);
  }
  if (error) {
    console.error("Wishlist insert failed:", error.code, error.message);
    return json({ error: "Something went wrong on our side. Please try again." }, 500);
  }
  return json({ ok: true });
}
