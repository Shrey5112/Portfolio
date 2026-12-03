import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    // Basic email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address format." },
        { status: 400 }
      );
    }

    if (message.trim().length < 10) {
      return NextResponse.json(
        { success: false, message: "Message should be at least 10 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL;

    // Helpful check if API key is missing
    if (!apiKey) {
      console.warn("RESEND_API_KEY is not defined in .env.local");
      return NextResponse.json(
        {
          success: false,
          message:
            "Email service is not configured yet. Please set RESEND_API_KEY and CONTACT_EMAIL in your .env.local file.",
        },
        { status: 500 }
      );
    }

    if (!toEmail) {
      console.warn("CONTACT_EMAIL is not defined in .env.local");
      return NextResponse.json(
        {
          success: false,
          message:
            "Recipient email is not configured. Please set CONTACT_EMAIL in your .env.local file.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress = (
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>"
    )
      .replace(/[^\x20-\x7E]/g, "")
      .trim();

    // Escape HTML special characters for the email body
    const escapedMessage = message
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject} - from ${name}`,
      text: `You received a new inquiry from your portfolio website:\n\nFrom: ${name} (${email})\nSubject: ${subject}\n\nMessage:\n${message}\n`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #0f172a; margin-top: 0; margin-bottom: 16px; border-bottom: 2px solid #6366f1; padding-bottom: 12px; font-size: 20px;">
            📬 New Portfolio Inquiry
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-size: 14px; width: 85px;"><strong>Sender:</strong></td>
              <td style="padding: 6px 0; color: #0f172a; font-size: 14px;"><strong>${name}</strong></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-size: 14px;"><strong>Email:</strong></td>
              <td style="padding: 6px 0; color: #6366f1; font-size: 14px;">
                <a href="mailto:${email}" style="color: #6366f1; text-decoration: underline;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #64748b; font-size: 14px;"><strong>Subject:</strong></td>
              <td style="padding: 6px 0; color: #0f172a; font-size: 14px;">${subject}</td>
            </tr>
          </table>

          <div style="background-color: #ffffff; padding: 18px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
            <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapedMessage}</p>
          </div>

          <p style="font-size: 12px; color: #94a3b8; margin: 0;">
            Sent directly from your portfolio contact form. Hit <strong>Reply</strong> to respond directly to ${name}.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        {
          success: false,
          message: error.message || "Failed to deliver message via Resend.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been sent successfully. I'll get back to you promptly.",
        data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to process request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
