import type { Faq } from '@/content/modules';
import { JsonLd } from './JsonLd';

/** FAQPage data for search engines. Use it once per page. */
export const FaqJsonLd = ({ items }: { items: Faq[] }) => (
  <JsonLd
    data={{
      '@type': 'FAQPage',
      mainEntity: items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }}
  />
);
