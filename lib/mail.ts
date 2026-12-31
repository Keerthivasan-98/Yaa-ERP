// Sends the forms by email: one message to the team, and a confirmation to whoever asked for a demo or a trial. Only the server uses this file, because it reads the mail password.
import nodemailer, { type SendMailOptions } from 'nodemailer';
import { DEMO_TOPICS } from '@/content/demo';
import { CHOSEN, CONFIRM, SUBJECT, TODO } from '@/content/mail';
import type { Enquiry } from './enquiry';
import { button, facts, heading, page, paragraph, steps } from './mailLayout';
import { SITE } from './site';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;

export const mailReady = !!(SMTP_HOST && SMTP_USER && SMTP_PASS);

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

const send = async (from: string, message: SendMailOptions) => {
  const sent = await post().sendMail({
    from: { name: from, address: MAIL_FROM || SMTP_USER! },
    ...message,
  });
  if (!sent.accepted.length) throw new Error('No recipient was accepted.');
};

const spaced = (phone: string) => `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;

/** Resolves when the mail server has accepted the message. “Reply” in the mailbox writes to the visitor. */
export const mailEnquiry = async (enquiry: Enquiry) => {
  const { form, name, phone, email, business, message, topics } = enquiry;
  const received = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  });
  const rows = [
    ['Name', name],
    ['Phone', spaced(phone)],
    ['Email', email],
    ['Business', business],
    [CHOSEN[form], topics.join('\n')],
    ['Message', message],
    ['Received', received],
  ].filter(([, value]) => value);
  const todo = TODO[form];
  await send(`${SITE.name} website`, {
    to: MAIL_TO || SITE.email,
    replyTo: { name, address: email },
    subject: `${SUBJECT[form]} from ${name}${business ? `, ${business}` : ''}`,
    text: `${todo}\n\n${rows.map(([label, value]) => `${label}: ${value.replace(/\n/g, label === 'Message' ? '\n' : ', ')}`).join('\n')}`,
    html: page(
      todo,
      heading(SUBJECT[form]) + paragraph(todo) + facts(rows) + button(`Call ${spaced(phone)}`, `tel:+91${phone}`),
      `Sent from the ${SITE.name} website. Reply to this email, and it goes to the visitor.`,
    ),
  });
};

/** Anyone can type any address into the form, so the confirmation repeats only a name that looks like one. A dot inside a word is parted, so that no mailbox turns it into a link. */
const greeting = (name: string) =>
  /^[\p{L}\p{M}][\p{L}\p{M} .'’-]{1,59}$/u.test(name) ? `Thank you, ${name.replace(/\.(?=\S)/g, '. ')}` : 'Thank you';

/** Tells the visitor that the request arrived, what they chose and what happens next. */
export const mailConfirmation = async ({ form, name, phone, email, topics }: Enquiry) => {
  if (form !== 'demo' && form !== 'trial') return;
  const words = CONFIRM[form];
  const hello = greeting(name);
  const call = `We’ll call you on ${spaced(phone)} ${words.call}`;
  // Only topics that are on the page, never text that someone made up.
  const plan = DEMO_TOPICS.filter((t) => topics.includes(t.name)).map((t) => [t.name, `Have ready: ${t.bring}`]);
  const change = 'If the number is wrong, or you want to add something, reply to this email.';
  const why = `You received this because someone entered this address on the ${SITE.name} website. If it wasn’t you, you can ignore it.`;
  await send(SITE.name, {
    to: email,
    replyTo: SITE.email,
    subject: words.subject,
    // Keeps “out of office” replies from answering it.
    headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
    text: [
      `${hello}.`,
      `${words.lead} ${call}`,
      plan.length ? `${words.list}\n${plan.map(([t, bring]) => `- ${t}. ${bring}`).join('\n')}` : '',
      `What happens next\n${words.next.map((x, i) => `${i + 1}. ${x}`).join('\n')}`,
      change,
      `${SITE.name}\n${SITE.email}\n${SITE.url}`,
      why,
    ]
      .filter(Boolean)
      .join('\n\n'),
    html: page(
      `${words.lead} ${call}`,
      heading(`${hello}.`) +
        paragraph(`${words.lead} ${call}`) +
        (plan.length ? heading(words.list, 2) + facts(plan) : '') +
        heading('What happens next', 2) +
        steps(words.next) +
        paragraph(change) +
        button('Questions to ask us', `${SITE.url}/buying-guide`),
      why,
    ),
  });
};
