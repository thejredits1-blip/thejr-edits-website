export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  try {
    const { name, email, service, message } = await req.json();
    if (!name || !email || !message) return new Response("Missing required fields", { status: 400 });
    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!key || !to || !from) return new Response("Email service is not configured", { status: 500 });

    const safe = (v) => String(v).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email,
        subject: `New THEJR EDITS inquiry — ${service || "Website"}`,
        html: `<h2>New website inquiry</h2><p><b>Name:</b> ${safe(name)}</p><p><b>Email:</b> ${safe(email)}</p><p><b>Service:</b> ${safe(service || "")}</p><p><b>Message:</b><br>${safe(message).replace(/\\n/g,"<br>")}</p>`
      })
    });
    if (!response.ok) return new Response("Could not send email", { status: 502 });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch {
    return new Response("Invalid request", { status: 400 });
  }
};