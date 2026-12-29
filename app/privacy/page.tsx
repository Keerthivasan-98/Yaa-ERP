import { CookieChoice } from '@/components/layout/CookieChoice';
import { LegalPage } from '@/components/legal/Legal';
import { LEGAL, PRIVACY, PRIVACY_SHORT } from '@/content/legal';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  'Privacy Policy',
  'What YAA ERP collects on this website and in the software, why, who sees it, how long it’s kept, and how to see, correct or delete your details.',
  '/privacy',
  !LEGAL.approved,
);

export default function Page() {
  return (
    <LegalPage
      name="Privacy policy"
      heading="Privacy policy,"
      marked="in plain words."
      answer="What we collect on this website and in the YAA ERP software, why we need it, who else sees it, and what you can ask us to do."
      short={PRIVACY_SHORT}
      clauses={PRIVACY}
      extra={{ cookies: <CookieChoice /> }}
    />
  );
}
