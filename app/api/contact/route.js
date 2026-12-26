/* ========================================
   API KIRIM PESAN (form Contact)
   form → /api/contact → Resend → email Tegar
   kunci rahasia disimpan di .env.local (tidak ikut ke browser)
======================================== */

import { buildEmail } from "./email";

const LIMIT = { name: 80, email: 120, message: 4000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // jebakan bot: kolom tersembunyi ini hanya diisi oleh bot
  if (body.website) {
    return Response.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (
    !name ||
    !message ||
    !EMAIL_PATTERN.test(email) ||
    name.length > LIMIT.name ||
    email.length > LIMIT.email ||
    message.length > LIMIT.message
  ) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!key || !to) {
    console.error("Kirim pesan gagal: RESEND_API_KEY atau CONTACT_TO_EMAIL belum diisi di .env.local");
    return Response.json({ ok: false, error: "config" }, { status: 500 });
  }

  const { html, text } = buildEmail({ name, email, message, site: "mochammadtegar.my.id" });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Pesan baru dari ${name} · Portfolio`,
        html,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Kirim pesan gagal:", response.status, await response.text());
      return Response.json({ ok: false, error: "send" }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Kirim pesan gagal:", error);
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }
}