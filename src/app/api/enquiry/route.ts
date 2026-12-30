import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, phone, specialty, message, source } = await req.json();

    const user = process.env.GMAIL_USER || "bhaktivedantahospital2022@gmail.com";
    const pass = process.env.GMAIL_APP_PASSWORD;

    if (!pass) {
      return NextResponse.json(
        { error: "GMAIL_APP_PASSWORD is not configured" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"BVH DNB Portal" <${user}>`,
      to: "dnb@bhaktivedantahospital.com",
      replyTo: email || undefined,
      subject: `New DNB / DrNB Enquiry — ${specialty || source || "Website"}`,
      text: [
        `Name: ${name || ""}`,
        `Email: ${email || ""}`,
        `Phone: ${phone || ""}`,
        `Specialty: ${specialty || ""}`,
        `Source Page: ${source || ""}`,
        "",
        "Message:",
        message || "",
      ].join("\n"),
    });

    return NextResponse.json({ status: "ok" });
  } catch (err) {
    console.error("Enquiry email error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
