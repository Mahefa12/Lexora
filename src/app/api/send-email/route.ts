import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { name, email, projectType, message } = await req.json();

    if (!name || !email || !projectType || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const toEmail = process.env.ENQUIRY_TO_EMAIL || 'vanderspeckr@lexora.co.za';
    const smtpUser = process.env.BREVO_SMTP_USER || 'vanderspeckr@lexora.co.za';
    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      console.warn('[send-email] No BREVO_API_KEY set. Simulating email send in development.');
      return NextResponse.json({ status: 'simulated', message: 'Email simulated (no SMTP credentials)' }, { status: 200 });
    }

    const nodemailer = (await import('nodemailer')).default;
    const host = process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com';
    const port = Number(process.env.BREVO_SMTP_PORT || 587);
    const secure = String(process.env.BREVO_SMTP_SECURE || 'false') === 'true';
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: apiKey,
      },
    });

    const info = await transporter.sendMail({
      from: `Lexora Store <${smtpUser}>`,
      to: toEmail,
      subject: `New Enquiry: ${projectType}`,
      replyTo: email,
      html: `
        <h3>New Project Enquiry</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Type:</strong> ${projectType}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
      text: `New Project Enquiry\n\nName: ${name}\nEmail: ${email}\nType: ${projectType}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ status: 'sent', messageId: info.messageId }, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[send-email] Error', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export function GET() {
  return NextResponse.json({ ok: true });
}
