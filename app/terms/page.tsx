import { LegalPage } from '@/components/legal/Legal';
import { LEGAL, TERMS, TERMS_SHORT } from '@/content/legal';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'Terms and Conditions',
  'The terms for using YAA ERP: the free trial, plans and payment, your data, GST figures, AI Copilot, and how either side can end the agreement.',
  '/terms',
  !LEGAL.approved,
);

export default function Page() {
  return (
    <LegalPage
      name="Terms and conditions"
      heading="Terms and conditions,"
      marked="in plain words."
      answer="What you can expect from us and what we ask of you when you use this website and the YAA ERP software."
      short={TERMS_SHORT}
      clauses={TERMS}
    />
  );
}
