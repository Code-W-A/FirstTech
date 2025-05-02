import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

// Creează transportul cu Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "webdynamicx@gmail.com", // Ex: webdynamicx@gmail.com
    pass: "ypeb yvmi ygat lahn", // Parolă de aplicație (nu parola contului)
  },
});

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    await transporter.sendMail({
      from: `"${name}" <contact@firsttech.ro>`,
      to: "contact@firsttech.ro",
      subject: subject || `Mesaj nou de la ${name}`,
      html: `
        <p><strong>Nume:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mesaj:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true, message: "Email trimis cu succes!" });
  } catch (err: any) {
    console.error("[SEND ERROR]", err);
    return NextResponse.json(
      { success: false, message: "Eroare la trimiterea emailului" },
      { status: 500 }
    );
  }
}
