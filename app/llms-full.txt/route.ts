import { MESSAGE_FAQS, MESSAGE_GROUPS } from '@/content/messages';
import { modulePath, MODULES, SUITES } from '@/content/modules';
import { GENERAL_FAQS, GLOSSARY, INDUSTRIES, MIXED_UP, PAPERS, POSTS } from '@/content/pages';
import { BUYING, CHECKLISTS, INVOICE_CHECKED, INVOICE_FAQS, INVOICE_PARTS, TRIAL } from '@/content/resources';
import { EXPLAINED, FEATURE_FAQS, GLOSSARY_FAQS, GUIDE_FAQS, TRADE_FAQS } from '@/content/search';
import { toolPath, TOOLS } from '@/content/tools';
import { SITE, UPDATED } from '@/lib/site';

export const dynamic = 'force-static';

const faqs = (items: { q: string; a: string }[]) => items.map((f) => `**${f.q}** ${f.a}`).join('\n\n');

const steps = (items: string[]) => items.map((s, i) => `${i + 1}. ${s}`).join('\n');

/** The searched question of a page, with its three facts. */
const explained = (id: string) => {
  const x = EXPLAINED[id];
  return `### ${x.q}\n\n${x.a}\n\n- You need it when: ${x.need}\n- Start here: ${x.first}\n- Know the limit: ${x.limit}`;
};

const OURS = { yes: 'Yes', part: 'Partly', no: 'No' };

/** The site’s main text in one Markdown file, for AI answer engines. */
export const GET = () =>
  new Response(
    [
      `# ${SITE.name}\n\n> ${SITE.description} Made by ${SITE.company}. Updated ${UPDATED}.`,
      'YAA ERP does not file GST returns, generate e-way bills, connect to bank accounts or work offline.',
      `## General questions\n\n${faqs([...GENERAL_FAQS, ...FEATURE_FAQS])}`,
      ...(['sale-management', 'client-management'] as const).map(
        (id) => `## ${SUITES[id].name}\n\n${SITE.url}${SUITES[id].path}\n\n${explained(id)}`,
      ),
      ...MODULES.map(
        (m) =>
          `## ${m.name} (${SUITES[m.suite].name})\n\n${SITE.url}${modulePath(m)}\n\n${m.answer}\n\n${m.points.map((p) => `- ${p.title}: ${p.text}`).join('\n')}\n\n### ${m.howTo.q}\n\n${steps(m.howTo.steps)}\n\n${explained(m.slug)}\n\n### Questions\n\n${faqs(m.faqs)}`,
      ),
      ...INDUSTRIES.map(
        (i) =>
          `## ${i.name}\n\n${SITE.url}/industries/${i.slug}\n\n${i.answer}\n\n${explained(i.slug)}\n\n${faqs([...i.faqs, ...TRADE_FAQS[i.slug]])}`,
      ),
      ...POSTS.map(
        (p) =>
          `## Guide: ${p.title}\n\n${SITE.url}/blog/${p.slug}\n\n${p.sections.map((s) => `### ${s.h}\n\n${s.p.join('\n\n')}`).join('\n\n')}\n\n${faqs(GUIDE_FAQS[p.slug])}`,
      ),
      ...TOOLS.map(
        (t) =>
          `## Free tool: ${t.name}\n\n${SITE.url}${toolPath(t.slug)}\n\n${t.answer}\n\n${t.rule.lines.map(([name, sum]) => `- ${name}: ${sum}`).join('\n')}\n\n${t.trap.title}. ${t.trap.text}\n\n${faqs(t.faqs)}`,
      ),
      `## GST invoice format\n\n${SITE.url}/gst-invoice-format\n\nChecked against the CGST Rules on ${INVOICE_CHECKED}. General information, not tax advice.\n\n${steps(INVOICE_PARTS.map((p) => `${p.title}: ${p.text}`))}\n\n${faqs(INVOICE_FAQS)}`,
      `## WhatsApp message templates\n\n${SITE.url}/message-templates (also in Tamil and Hindi)\n\n${MESSAGE_GROUPS.map((g) => `### ${g.title}\n\n${g.items.map((m) => `- ${m.when}: “${m.text.en}” ${m.why}`).join('\n')}`).join('\n\n')}\n\n${faqs(MESSAGE_FAQS)}`,
      ...CHECKLISTS.map(
        (c) =>
          `## Checklist: ${c.name}\n\n${SITE.url}/checklists#${c.id}\n\n${c.when}.\n\n${steps(c.steps.map((s) => `${s.do}. ${s.why}`))}`,
      ),
      ...TRIAL.map(
        (t) =>
          `## Seven-day trial plan: ${t.name}\n\n${SITE.url}/trial-plan#${t.id}\n\n${steps(t.days.map((d) => `${d.title}. ${d.jobs.join(' ')} It passes if: ${d.pass}`))}`,
      ),
      `## Questions to ask before buying billing software\n\n${SITE.url}/buying-guide\n\n${steps(BUYING.map((b) => `${b.q} ${b.why} A good answer: ${b.good} YAA ERP: ${OURS[b.ours]}. ${b.answer}`))}`,
      `## GST and billing terms\n\n${GLOSSARY.map(([t, d]) => `- ${t}: ${d}`).join('\n')}\n\n${faqs(GLOSSARY_FAQS)}`,
      `## Words that get mixed up\n\n${MIXED_UP.map(({ a, b, tell }) => `- ${a[0]} or ${b[0]}? ${a[0]}: ${a[1]}. ${b[0]}: ${b[1]}. ${tell}`).join('\n')}`,
      `## The papers of one sale, in order\n\n${PAPERS.map(([name, when], i) => `${i + 1}. ${name}: ${when}.`).join('\n')}`,
      `## Contact\n\n${SITE.email}`,
    ].join('\n\n') + '\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
