import { NextResponse } from "next/server";

/**
 * Reçoit { firstName, email, source } et transmet le contact à LEADS_WEBHOOK_URL
 * (Make, Zapier, n8n, outil d'emailing...).
 * Sans webhook, la production refuse l'envoi plutôt que de perdre un contact en silence.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const firstName = typeof body?.firstName === "string" ? body.firstName.trim().slice(0, 80) : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  const source = typeof body?.source === "string" ? body.source.slice(0, 60) : "site";

  if (!firstName || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("LEADS_WEBHOOK_URL n'est pas configurée : contact refusé.");
      return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
    }
    console.warn("LEADS_WEBHOOK_URL n'est pas configurée : contact accepté en local, mais non enregistré.");
    return NextResponse.json({ ok: true });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, email, source, createdAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook : statut ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Échec de transmission du contact", error);
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
}
