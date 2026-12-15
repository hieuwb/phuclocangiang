import { NextResponse } from 'next/server';
import { PRODUCT_INQUIRY_OPTIONS } from '@/data/contact';

interface ContactRequestPayload {
  name: string;
  company: string;
  countryOrProvince: string;
  email: string;
  phone: string;
  product: string;
  estimatedQuantity: string;
  message: string;
  websiteUrl: string;
  locale: 'en' | 'vi';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  companyMax: 160,
  countryMin: 2,
  countryMax: 120,
  emailMax: 180,
  phoneMax: 60,
  productMax: 120,
  quantityMax: 160,
  messageMax: 3000,
} as const;

function sanitizeString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function resolveProductLabel(productValue: string): string {
  const matched = PRODUCT_INQUIRY_OPTIONS.find((item) => item.value === productValue);
  if (matched) {
    return `${matched.label.en} (${matched.value})`;
  }
  return productValue || 'General Inquiry';
}

function buildInquirySummaryText(data: Omit<ContactRequestPayload, 'websiteUrl'>): string {
  const productLabel = resolveProductLabel(data.product);
  const lines = [
    'New Quote / Contact Inquiry — PHUC LOC AN GIANG',
    '--------------------------------------------------',
    `Name: ${data.name}`,
    `Company / Store: ${data.company || 'N/A'}`,
    `Country / Province: ${data.countryOrProvince}`,
    `Email: ${data.email}`,
    `WhatsApp / Phone: ${data.phone || 'N/A'}`,
    `Product of Interest: ${productLabel}`,
    `Estimated Quantity: ${data.estimatedQuantity || 'N/A'}`,
    `Preferred Language: ${data.locale.toUpperCase()}`,
    '',
    'Message:',
    data.message || '(No additional message provided)',
  ];
  return lines.join('\n');
}

function buildInquiryHtml(data: Omit<ContactRequestPayload, 'websiteUrl'>): string {
  const productLabel = resolveProductLabel(data.product);
  const rows: Array<[string, string]> = [
    ['Full Name', data.name],
    ['Company / Store', data.company || '—'],
    ['Country / Province', data.countryOrProvince],
    ['Email', data.email],
    ['WhatsApp / Phone', data.phone || '—'],
    ['Product of Interest', productLabel],
    ['Estimated Quantity', data.estimatedQuantity || '—'],
    ['Site Locale', data.locale.toUpperCase()],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #DCE3EE;background:#F5F7FB;font-weight:700;color:#0B214B;width:190px;">${escapeHtml(
          label,
        )}</td><td style="padding:8px 12px;border:1px solid #DCE3EE;color:#0E1B33;">${escapeHtml(
          val,
        )}</td></tr>`,
    )
    .join('');

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#0E1B33;max-width:640px;margin:0 auto;">
      <div style="background:#0B214B;color:#FFFFFF;padding:18px 22px;border-radius:8px 8px 0 0;">
        <h2 style="margin:0;font-size:18px;">New Quote Inquiry — Phuc Loc An Giang</h2>
      </div>
      <div style="border:1px solid #DCE3EE;border-top:none;padding:20px 22px;border-radius:0 0 8px 8px;background:#FFFFFF;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
        <div style="margin-top:16px;padding:14px;background:#F5F7FB;border:1px solid #DCE3EE;border-radius:6px;">
          <div style="font-size:12px;font-weight:700;color:#0B214B;text-transform:uppercase;margin-bottom:6px;">Message &amp; Specifications</div>
          <div style="font-size:14px;line-height:1.55;white-space:pre-wrap;">${escapeHtml(
            data.message || '(No additional message provided)',
          )}</div>
        </div>
      </div>
    </div>
  `.trim();
}

async function sendViaResend(
  data: Omit<ContactRequestPayload, 'websiteUrl'>,
  summaryText: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    return false;
  }

  const productLabel = resolveProductLabel(data.product);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[Quote Inquiry] ${data.name} (${data.countryOrProvince}) — ${productLabel}`,
      text: summaryText,
      html: buildInquiryHtml(data),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }

  return true;
}

async function sendViaTelegram(summaryText: string): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return false;
  }

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: summaryText.slice(0, 4000),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Telegram API error (${response.status}): ${errText}`);
  }

  return true;
}

export async function POST(request: Request) {
  let rawBody: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid request payload.' },
        { status: 400 },
      );
    }
    rawBody = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON request body.' },
      { status: 400 },
    );
  }

  // Honeypot anti-spam check: silently succeed without dispatching notifications
  const websiteUrl = sanitizeString(rawBody.websiteUrl);
  if (websiteUrl.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const payload: Omit<ContactRequestPayload, 'websiteUrl'> = {
    name: sanitizeString(rawBody.name),
    company: sanitizeString(rawBody.company),
    countryOrProvince: sanitizeString(rawBody.countryOrProvince),
    email: sanitizeString(rawBody.email),
    phone: sanitizeString(rawBody.phone),
    product: sanitizeString(rawBody.product) || 'general',
    estimatedQuantity: sanitizeString(rawBody.estimatedQuantity),
    message: sanitizeString(rawBody.message),
    locale: rawBody.locale === 'vi' ? 'vi' : 'en',
  };

  const fieldErrors: Record<string, string> = {};

  if (
    payload.name.length < FIELD_LIMITS.nameMin ||
    payload.name.length > FIELD_LIMITS.nameMax
  ) {
    fieldErrors.name = 'Name must be between 2 and 120 characters.';
  }

  if (payload.company.length > FIELD_LIMITS.companyMax) {
    fieldErrors.company = 'Company / Store must not exceed 160 characters.';
  }

  if (
    payload.countryOrProvince.length < FIELD_LIMITS.countryMin ||
    payload.countryOrProvince.length > FIELD_LIMITS.countryMax
  ) {
    fieldErrors.countryOrProvince =
      'Country / Province must be between 2 and 120 characters.';
  }

  if (
    payload.email.length === 0 ||
    payload.email.length > FIELD_LIMITS.emailMax ||
    !EMAIL_REGEX.test(payload.email)
  ) {
    fieldErrors.email = 'Please provide a valid email address.';
  }

  if (payload.phone.length > FIELD_LIMITS.phoneMax) {
    fieldErrors.phone = 'Phone / WhatsApp must not exceed 60 characters.';
  }

  if (payload.product.length > FIELD_LIMITS.productMax) {
    fieldErrors.product = 'Invalid product selection.';
  }

  if (payload.estimatedQuantity.length > FIELD_LIMITS.quantityMax) {
    fieldErrors.estimatedQuantity = 'Estimated quantity must not exceed 160 characters.';
  }

  if (payload.message.length > FIELD_LIMITS.messageMax) {
    fieldErrors.message = 'Message must not exceed 3000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: Object.values(fieldErrors)[0],
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const hasResendConfig = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim(),
  );
  const hasTelegramConfig = Boolean(
    process.env.TELEGRAM_BOT_TOKEN?.trim() && process.env.TELEGRAM_CHAT_ID?.trim(),
  );

  // Clean fallback when neither Resend nor Telegram env vars are configured
  if (!hasResendConfig && !hasTelegramConfig) {
    console.info(
      '[contact-inquiry]',
      JSON.stringify({
        receivedAt: new Date().toISOString(),
        ...payload,
      }),
    );
    return NextResponse.json({ ok: true, delivery: 'logged' }, { status: 200 });
  }

  const summaryText = buildInquirySummaryText(payload);
  const deliveredChannels: string[] = [];
  const channelErrors: string[] = [];

  if (hasResendConfig) {
    try {
      const sent = await sendViaResend(payload, summaryText);
      if (sent) deliveredChannels.push('resend');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Resend delivery failed';
      console.error('[contact-inquiry:resend]', msg);
      channelErrors.push(msg);
    }
  }

  if (hasTelegramConfig) {
    try {
      const sent = await sendViaTelegram(summaryText);
      if (sent) deliveredChannels.push('telegram');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Telegram delivery failed';
      console.error('[contact-inquiry:telegram]', msg);
      channelErrors.push(msg);
    }
  }

  if (deliveredChannels.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Unable to deliver inquiry right now. Please reach us directly via email or WhatsApp.',
      },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      delivery: deliveredChannels.join('+'),
    },
    { status: 200 },
  );
}
