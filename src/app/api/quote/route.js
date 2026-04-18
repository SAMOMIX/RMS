import { NextResponse } from "next/server";
import { createTransporter } from "@/lib/mail";

export const runtime = "nodejs";

export async function POST(request) {
  const formData = await request.formData();
  const file = formData.get("file");

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message")
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    return NextResponse.json({ error: "Tous les champs sont requis." }, { status: 400 });
  }

  const transporter = createTransporter();
  const attachments = [];

  if (file && typeof file.arrayBuffer === "function" && file.size > 0) {
    attachments.push({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer())
    });
  }

  await transporter.sendMail({
    from: process.env.SMTP_USER || "no-reply@rms.local",
    to: process.env.MAIL_TO || process.env.SMTP_USER || "contact@example.com",
    replyTo: payload.email,
    subject: `[RMS] ${payload.subject}`,
    text: `Nom: ${payload.name}\nEmail: ${payload.email}\nObjet: ${payload.subject}\n\n${payload.message}`,
    attachments
  });

  return NextResponse.json({ ok: true });
}
