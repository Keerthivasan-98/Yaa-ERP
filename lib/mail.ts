// Sends an enquiry to the team by email. Only the server uses this file, because it reads the mail password.
import nodemailer from 'nodemailer';
import type { Enquiry } from './enquiry';
import { SITE } from './site';

const SUBJECT: Record<Enquiry['form'], string> = {
  contact: 'Message',
  demo: 'Demo request',
  pricing: 'Price request',
};

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;

export const mailReady = !!(SMTP_HOST && SMTP_USER && SMTP_PASS);

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const port = Number(SMTP_PORT) || 587;

/** Port 465 is encrypted from the start. Every other port must switch to encryption before the password is sent. */
const post = () =>
  nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

/** Resolves when the mail server has accepted the message. “Reply” in the mailbox writes to the visitor, if they left an address. */
export const mailEnquiry = async (enquiry: Enquiry) => {
  const { form, name, phone, email, business, message, topics } = enquiry;
  const rows = [
    ['Name', name],
    ['Phone', phone],
    ['Email', email],
    ['Business', business],
    ['Chosen', topics.join(', ')],
    ['Message', message],
  ].filter(([, value]) => value);
  const cell = 'padding:8px 16px 8px 0;border-top:1px solid #d5dfe4;vertical-align:top;text-align:left';
  const sent = await post().sendMail({
    from: { name: `${SITE.name} website`, address: MAIL_FROM || SMTP_USER! },
    to: MAIL_TO || SITE.email,
    replyTo: email ? { name, address: email } : undefined,
    subject: `${SUBJECT[form]} from ${name}${business ? `, ${business}` : ''}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<table style="border-collapse:collapse;font:16px/1.5 Arial,sans-serif;color:#12232c">${rows
      .map(
        ([label, value]) =>
          `<tr><th style="${cell}">${label}</th><td style="${cell};white-space:pre-wrap">${escape(value)}</td></tr>`,
      )
      .join('')}</table>`,
  });
  if (!sent.accepted.length) throw new Error('No recipient was accepted.');
};
