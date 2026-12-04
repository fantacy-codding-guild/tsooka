import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { ok: false, error: "Email is not configured" },
      { status: 500 },
    );
  }

  // Created inside the handler so the build does not need the key
  const resend = new Resend(apiKey);

  const data = await request.json();

  // Bots fill the hidden field; pretend success and drop it
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  if (!data.name || !data.email || !data.message || !data.enquiryType) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }

  const rows: [string, unknown][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Company / venue", data.company || "-"],
    ["City", data.city || "-"],
    ["Topic", data.enquiryType],
    ["Preferred reply", data.contactMethod || "Email"],
    ["Newsletter", data.newsletter ? "Yes" : "No"],
  ];

  const html = `
    <h2>New Tsooka enquiry</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`,
        )
        .join("")}
    </table>
    <h3>Message</h3>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>
  `;

  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Tsooka <onboarding@resend.dev>",
    to: [toEmail],
    replyTo: data.email,
    subject: `Tsooka enquiry: ${data.enquiryType} (${data.name})`,
    html,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { ok: false, error: "Email failed to send" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
