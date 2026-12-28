import { ModulePage } from '@/components/ModulePage';
import { findModule, modulePath } from '@/content/modules';
import { pageMeta } from '@/lib/site';

const m = findModule('whatsapp-integration');
export const metadata = pageMeta(m.metaTitle, m.metaDescription, modulePath(m));

export default function Page() {
  return <ModulePage m={m} />;
}
