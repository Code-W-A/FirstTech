// app/api/contact/route.ts
import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/* ────────── Transporter ────────── */
const transporter = nodemailer.createTransport({
  host: "mail.firsttech.ro",
  port: 465,                 // sau 587
  secure: true,              // true pentru 465, false pentru 587
  auth: {
    user: "tehnic@firsttech.ro",
    pass: "#789Daniel2008",
  },
  logger: true,              // ← scrie conversația SMTP în console
  debug:  true,              // ← info suplimentar de debug
});

/* ────────── POST /api/contact ────────── */
export async function POST(request: NextRequest) {
  try {
    /* 1. Body & validări */
    const body = await request.json();
    console.log("[contact] body primit:", body);

    const { name, email, subject, message, phone } = body;

    if (!name || !email || !message) {
      console.warn("[contact] lipsesc câmpuri obligatorii");
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required fields" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.warn("[contact] format email invalid:", email);
      return NextResponse.json(
        { success: false, message: "Invalid email format" },
        { status: 400 },
      );
    }

    /* 2. MailOptions */
    const mailOptions = {
      from: "tehnic@firsttech.ro",
      to:   "tehnic@firsttech.ro",
      subject: subject || `New message from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        ${phone ? `Phone: ${phone}` : ""}

        Message:
        ${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 5px;">
          <h2 style="color: #333; border-bottom: 1px solid #eee; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          <div style="background:#f9f9f9; padding:15px; border-radius:4px; margin-top:20px;">
            <h3 style="margin-top:0;">Message:</h3>
            <p style="white-space:pre-line;">${message}</p>
          </div>
          <div style="margin-top:30px; font-size:12px; color:#777; text-align:center;">
            <p>This email was sent from the F1RSTtech website contact form.</p>
          </div>
        </div>
      `,
    };

    console.log("[contact] trimit către:", mailOptions.to, "| subiect:", mailOptions.subject);

    /* 3. Trimite emailul */
    const info = await transporter.sendMail(mailOptions);

    console.log("[contact] SUCCES – messageId:", info.messageId);
    console.log("[contact] răspuns SMTP:", info.response);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error: any) {
    console.error("[contact] EROARE la sendMail:", error);
    if (error?.response) {
      // răspuns SMTP (ex. 535 Authentication failed)
      console.error("[contact] răspuns SMTP:", error.response);
    }

    return NextResponse.json(
      { success: false, message: "Failed to send email" },
      { status: 500 },
    );
  }
}
