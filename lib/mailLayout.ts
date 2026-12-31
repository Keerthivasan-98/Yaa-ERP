// The look of the emails. Mail programs know little CSS, so this is made of tables with a style on every part.
import { SITE } from './site';
import { COLOR } from './tokens';

/** Loaded from the website, because Gmail’s app does not show a logo that is attached. It has a white plate of its own: dark mode turns the header black, and the letters are dark. */
const LOGO = `${SITE.url}/logo-email.png`;

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const FONT = 'font-family:Arial,Helvetica,sans-serif';

export const heading = (text: string, level: 1 | 2 = 1) =>
  `<h${level} style="margin:${level === 1 ? '0 0 12px' : '28px 0 8px'};${FONT};font-size:${level === 1 ? 26 : 18}px;line-height:1.25;color:${COLOR.ink}">${escape(text)}</h${level}>`;

export const paragraph = (text: string) =>
  `<p style="margin:0 0 16px;${FONT};font-size:16px;line-height:1.6;color:${COLOR.text}">${escape(text)}</p>`;

/** Two columns: a name, and what belongs to it. */
export const facts = (rows: string[][]) => {
  const cell = `padding:10px 16px 10px 0;border-top:1px solid ${COLOR.lineCool};${FONT};font-size:16px;line-height:1.5;color:${COLOR.text};vertical-align:top;text-align:left`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-bottom:1px solid ${COLOR.lineCool}">${rows
    .map(
      ([name, value]) =>
        `<tr><td width="34%" style="${cell};font-weight:bold">${escape(name)}</td><td style="${cell};padding-right:0;word-break:break-word">${escape(value).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('')}</table>`;
};

export const steps = (texts: string[]) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px">${texts
    .map(
      (text, i) =>
        `<tr><td style="padding:6px 12px 6px 0;vertical-align:top"><div style="width:28px;height:28px;border-radius:4px;background:${COLOR.gold};${FONT};font-size:15px;font-weight:bold;line-height:28px;text-align:center;color:${COLOR.ink}">${i + 1}</div></td><td style="padding:8px 0;${FONT};font-size:16px;line-height:1.5;color:${COLOR.text}">${escape(text)}</td></tr>`,
    )
    .join('')}</table>`;

export const button = (text: string, href: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 0"><tr><td bgcolor="${COLOR.ink}" style="border-radius:4px"><a href="${escape(href)}" style="display:inline-block;padding:13px 22px;${FONT};font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">${escape(text)}</a></td></tr></table>`;

/** The whole message: logo, `body` and the foot. `preview` is the line that a mailbox shows beside the subject. */
export const page = (preview: string, body: string, note: string) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
</head>
<body style="margin:0;padding:0;background:${COLOR.page}">
<div style="display:none;max-height:0;overflow:hidden">${escape(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${COLOR.page}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td bgcolor="#ffffff" style="padding:10px 16px;border-bottom:4px solid ${COLOR.gold}"><img src="${LOGO}" width="209" height="68" alt="${SITE.name}" style="display:block;border:0;${FONT};font-size:24px;font-weight:bold;color:${COLOR.ink}"></td></tr>
<tr><td bgcolor="#ffffff" style="padding:32px 28px">${body}</td></tr>
<tr><td bgcolor="${COLOR.inkDark}" style="padding:22px 28px;${FONT};font-size:14px;line-height:1.6;color:${COLOR.inkSoft}">
<strong style="color:#ffffff">Plan. Manage. <span style="color:${COLOR.gold}">Grow.</span></strong><br>
<a href="mailto:${SITE.email}" style="color:#ffffff">${SITE.email}</a> &nbsp; <a href="${SITE.url}" style="color:#ffffff">${SITE.url.replace(/^https?:\/\//, '')}</a><br><br>
${escape(note)}</td></tr>
</table></td></tr></table>
</body>
</html>`;
