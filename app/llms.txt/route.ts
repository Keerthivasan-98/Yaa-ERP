import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export const GET = () =>
  new Response(
    `# ${SITE.name}\n\n> ${SITE.description} Made by ${SITE.company}.\n\nYAA ERP does not file GST returns, generate e-way bills, connect to bank accounts or work offline.\n\n## Pages\n\n${ROUTES.map((r) => `- [${r.name}](${SITE.url}${r.path}): ${r.note}`).join('\n')}\n\nFull text: ${SITE.url}/llms-full.txt\n\n## Contact\n\n${SITE.email}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
