import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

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

    // 1. If RESEND_API_KEY is configured, forward real email
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: [process.env.CONTACT_TO_EMAIL || 'e.abineshabi99@gmail.com'],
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
