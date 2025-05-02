// app/api/send-email/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/* ——— Rulăm pe runtime Node, altfel nu merge în producție (ex. Vercel) ——— */
export const runtime = "nodejs";

/* ——— Transporter Next > Nodemailer (setări din cPanel) ——— */
const transporter = nodemailer.createTransport({
  host:   "mail.firsttech.ro",
  port:   465,          // SMTP SSL/TLS direct
  secure: true,         // true pentru 465
  auth: {
    user: "contact@firsttech.ro",
    pass: "ContactFirstTech!",   // ⛔ parola e hard-codata aici
  },
  /* Dacă certificatul TLS e self-signed (caz tipic cPanel), dezactivează verificarea: */
  tls: {
    rejectUnauthorized: false,
  },
  /* Log & debug utile în local, lasă-le on cât timp testezi: */
  logger: true,
  debug:  true,
});

/* ——— POST /api/send-email ——— */
export async function POST(request: NextRequest) {
  try {
    /* 1. Citim body-ul */
    const { name, email, subject, message, phone } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email și message sunt obligatorii" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Format email invalid" },
        { status: 400 },
      );
    }

    /* 2. Construim emailul */
    const mailOptions = {
      from: "contact@firsttech.ro", // trebuie să fie același user
      to:   "contact@firsttech.ro",
      subject: subject || `New message from ${name}`,
      text: `Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}\n` : ""}Message:
${message}`,
      html: `
        <div style="font-family: Arial; max-width:600px; margin:0 auto">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          <h3>Message:</h3>
          <p style="white-space:pre-line">${message}</p>
          <hr />
          <p style="font-size:12px;color:#777;text-align:center">
            Mail trimis din formularul de contact F1RSTtech
          </p>
        </div>`,
    };

    /* 3. Trimitem */
    const info = await transporter.sendMail(mailOptions);
    console.log("[send-email] OK – messageId:", info.messageId);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (err: any) {
    console.error("[send-email] ERROR:", err?.response || err);
    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 },
    );
  }
}
