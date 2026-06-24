import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 },
      );
    }

    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;

    if (!smtpEmail || smtpEmail === 'your-email@gmail.com' || !smtpPassword || smtpPassword === 'your-app-password') {
      return NextResponse.json(
        { error: 'Email service is not configured. Please contact me directly at aayanh612@gmail.com.' },
        { status: 501 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpEmail,
        pass: smtpPassword,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_EMAIL,
      to: 'ayanhumayoun1@gmail.com',
      replyTo: email,
      subject: `[Portfolio] ${subject || 'New Inquiry'} from ${name}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #00FF41;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #8A8A8A;">Name</td>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #fff;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #8A8A8A;">Email</td>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #fff;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #8A8A8A;">Subject</td>
              <td style="padding: 8px 12px; border: 1px solid #333; color: #fff;">${subject || 'N/A'}</td>
            </tr>
          </table>
          <div style="padding: 16px; border: 1px solid #333; border-radius: 8px; background: #111;">
            <p style="margin: 0; color: #8A8A8A; font-size: 12px;">MESSAGE</p>
            <p style="color: #fff; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 },
    );
  }
}
