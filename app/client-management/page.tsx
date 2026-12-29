import { SuitePage } from '@/components/modules/SuitePage';
import { SUITE_PAGES } from '@/content/suites';
import { pageMeta } from '@/lib/site';

const content = SUITE_PAGES['client-management'];
export const metadata = pageMeta(...content.meta);

export default function Page() {
  return <SuitePage {...content} />;
}
