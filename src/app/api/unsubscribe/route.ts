import { type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";
import {
  escapeHtml,
  newsletterSecret,
  normalizeEmail,
  unsubscribeToken,
} from "@/lib/newsletter";

/**
 * Unsubscribe flow.
 *
 * GET  shows a confirmation page with a button. Nothing is deleted. Email
 *      link scanners and prefetchers only ever send GET requests, so they
 *      cannot unsubscribe anyone.
 * POST deletes the subscriber, but only with a valid signed token.
 */

function page(title: string, bodyHtml: string) {
  return new Response(
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#FAF9F5;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:420px;padding:40px;text-align:center;">
    <p style="font-size:15px;font-weight:bold;color:#1A1A1A;margin:0;">Research <span style="color:#6B21E8;">|</span> Code <span style="color:#6B21E8;">|</span> Respond</p>
    <h1 style="font-size:22px;color:#1A1A1A;margin:24px 0 8px;">${escapeHtml(title)}</h1>
    ${bodyHtml}
  </div>
</body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

function message(text: string) {
  return `<p style="font-size:14px;line-height:1.6;color:#6B7280;margin:0;">${escapeHtml(text)}</p>`;
}

function confirmForm(email: string, token: string) {
  return `<p style="font-size:14px;line-height:1.6;color:#6B7280;margin:0 0 24px;">Unsubscribe ${escapeHtml(email)} from the Research Code Respond newsletter?</p>
    <form method="post" action="/api/unsubscribe">
      <input type="hidden" name="email" value="${escapeHtml(email)}">
      <input type="hidden" name="token" value="${escapeHtml(token)}">
      <button type="submit" style="background:#6B21E8;color:#ffffff;border:0;border-radius:999px;padding:12px 28px;font-size:14px;font-weight:bold;cursor:pointer;">Unsubscribe</button>
    </form>`;
}

/** Returns a reason string when the link can't be used, or null when it's valid. */
function checkLink(email: string, token: string): string | null {
  const secret = newsletterSecret();
  if (!email || !token || !secret) {
    return "This unsubscribe link is incomplete. Please write to info@researchcoderespond.org and we'll remove you by hand.";
  }
  if (token !== unsubscribeToken(email, secret)) {
    return "This unsubscribe link doesn't check out. Please use the link from a recent email, or write to info@researchcoderespond.org.";
  }
  return null;
}

/** Step 1: confirmation page. Does not change anything. */
export async function GET(req: NextRequest) {
  const email = normalizeEmail(req.nextUrl.searchParams.get("email") ?? "");
  const token = req.nextUrl.searchParams.get("token") ?? "";

  const problem = checkLink(email, token);
  if (problem) return page("Link not valid", message(problem));
  return page("Unsubscribe", confirmForm(email, token));
}

/** Step 2: the button on the confirmation page. */
export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  const email = normalizeEmail(String(form?.get("email") ?? ""));
  const token = String(form?.get("token") ?? "");

  const problem = checkLink(email, token);
  if (problem) return page("Link not valid", message(problem));

  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) {
    return page(
      "Something's missing",
      message("We couldn't process this right now. Please write to info@researchcoderespond.org.")
    );
  }

  const supabase = createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("subscribers").delete().eq("email", email);
  if (error) {
    return page(
      "Something went wrong",
      message("We couldn't update your subscription. Please try again, or write to info@researchcoderespond.org.")
    );
  }

  return page(
    "You're unsubscribed",
    message(
      `${email} won't receive our newsletter anymore. Changed your mind? You can re-subscribe any time from the site footer.`
    )
  );
}
