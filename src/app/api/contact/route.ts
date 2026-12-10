import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const revalidate = 0;

export async function GET() {
  return NextResponse.json({
    status: 'online',
    service: 'portfolio-contact-api',
    timestamp: new Date().toISOString(),
  });
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// In-memory fallback log ensuring submissions never fail with 500
const memoryInbox: unknown[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? 'Portfolio Inquiry').trim();
    const message = (body.message ?? '').trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: 'Please provide your name (2–100 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 3000) {
      return NextResponse.json(
        { error: 'Message must be between 5 and 3000 characters.' },
        { status: 400 }
      );
    }

    const record = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name,
      email,
      subject: subject.slice(0, 140),
      message,
      receivedAt: new Date().toISOString(),
    };

    let deliveredVia = 'persisted-inbox';

    // 1. If Gmail SMTP credentials are configured, send directly via Gmail
    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || gmailUser || 'e.abineshabi99@gmail.com';

    if (gmailUser && gmailAppPassword) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: gmailUser,
            pass: gmailAppPassword.replace(/\s+/g, ''),
          },
        });

        const formattedTime = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date(record.receivedAt)) + ' IST';

        await transporter.sendMail({
          from: `"Abinesh Portfolio • ${name.replace(/"/g, '')}" <${gmailUser}>`,
          to: contactToEmail,
          replyTo: `${name.replace(/"/g, '')} <${email}>`,
          subject: `[Portfolio Inquiry] ${name} — ${record.subject}`,
          text: `NEW PORTFOLIO INQUIRY\n\nName: ${name}\nEmail: ${email}\nTime: ${formattedTime}\nSubject: ${record.subject}\n\nMessage:\n${message}`,
          html: `
            <div style="margin:0;padding:24px 12px;background:#F4EFE6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E5DCCD;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(27,32,39,0.06);">
                <tr>
                  <td style="background:#FAF8F4;padding:22px 26px;border-bottom:2px solid #C9A66B;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#EFE5D3;color:#8D6E3B;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;">
                            Abinesh Elangovan &bull; Portfolio Inquiry
                          </span>
                          <h1 style="margin:10px 0 0;font-size:20px;line-height:1.3;color:#1B2027;font-weight:700;">
                            ${escapeHtml(record.subject)}
                          </h1>
                        </td>
                        <td align="right" style="vertical-align:top;">
                          <div style="width:40px;height:40px;border-radius:12px;background:#C9A66B;color:#FFFFFF;font-weight:700;font-size:15px;line-height:40px;text-align:center;font-family:Georgia,serif;">
                            AE
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding:22px 26px 8px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FAF8F4;border:1px solid #EAE2D3;border-radius:12px;">
                      <tr>
                        <td style="padding:14px 18px;border-bottom:1px solid #EAE2D3;width:110px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8D6E3B;">
                          Name
                        </td>
                        <td style="padding:14px 18px;border-bottom:1px solid #EAE2D3;font-size:15px;font-weight:600;color:#1B2027;">
                          ${escapeHtml(name)}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:14px 18px;border-bottom:1px solid #EAE2D3;width:110px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8D6E3B;">
                          Email
                        </td>
                        <td style="padding:14px 18px;border-bottom:1px solid #EAE2D3;font-size:14px;">
                          <a href="mailto:${escapeHtml(email)}" style="color:#92713D;font-weight:600;text-decoration:none;">
                            ${escapeHtml(email)}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:14px 18px;width:110px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8D6E3B;">
                          Time
                        </td>
                        <td style="padding:14px 18px;font-size:13px;color:#475569;font-weight:500;">
                          ${escapeHtml(formattedTime)}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding:16px 26px 24px;">
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.2px;color:#8D6E3B;margin-bottom:8px;">
                      Message
                    </div>
                    <div style="padding:16px 18px;background:#FAF8F4;border-left:4px solid #C9A66B;border-radius:8px;color:#1B2027;font-size:14px;line-height:1.65;white-space:pre-wrap;">${escapeHtml(message)}</div>

                    <div style="margin-top:20px;">
                      <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${record.subject}`)}" style="display:inline-block;padding:11px 22px;border-radius:999px;background:#C9A66B;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">
                        Reply to ${escapeHtml(name)} &rarr;
                      </a>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style="padding:14px 26px;background:#FAF8F4;border-top:1px solid #EAE2D3;font-size:11px;color:#64748B;text-align:center;">
                    Received directly from Abinesh Elangovan&rsquo;s Portfolio Contact Form
                  </td>
                </tr>
              </table>
            </div>
          `,
        });

        deliveredVia = 'gmail-smtp';
      } catch (err) {
        console.error('Gmail SMTP dispatch failed:', err);
      }
    } else if (process.env.RESEND_API_KEY) {
      // 2. Fallback to Resend if configured
      const resendKey = process.env.RESEND_API_KEY;
      try {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: [contactToEmail],
            reply_to: email,
            subject: `[Portfolio] ${record.subject} — ${name}`,
            text: `From: ${name} <${email}>\nSubject: ${record.subject}\n\n${message}`,
          }),
        });
        if (emailRes.ok) {
          deliveredVia = 'resend';
        }
      } catch (err) {
        console.warn('Resend dispatch skipped/failed:', err);
      }
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      try {
        const hookRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(record),
        });
        if (hookRes.ok) {
          deliveredVia = 'webhook';
        }
      } catch (err) {
        console.warn('Webhook dispatch skipped/failed:', err);
      }
    }

    // 2. Persist inquiry to local JSON inbox archive safely
    try {
      const dataDir = path.join(process.cwd(), 'data');
      const inboxFile = path.join(dataDir, 'contact-inquiries.json');
      await fs.mkdir(dataDir, { recursive: true });
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(inboxFile, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        existing = [];
      }
      existing.unshift(record);
      await fs.writeFile(inboxFile, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
    } catch {
      // Memory fallback if filesystem write is restricted
      memoryInbox.unshift(record);
      deliveredVia = 'received';
    }

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        deliveredVia,
        receivedAt: record.receivedAt,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json(
      { error: 'Invalid submission payload. Please check your inputs and try again.' },
      { status: 400 }
    );
  }
}
