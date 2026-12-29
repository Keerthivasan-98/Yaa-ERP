import { notFound } from 'next/navigation';
import { findModule, type ModuleContent, modulePath, modulesOf, type Suite } from '@/content/modules';
import { pageMeta } from '@/lib/site';
import { ModulePage } from './ModulePage';

type Props = { params: Promise<{ module: string }> };

const metaOf = (m: ModuleContent) => pageMeta(m.metaTitle, m.metaDescription, modulePath(m));

/** What app/<suite>/[module]/page.tsx needs: one page for every module of the suite. */
export const moduleRoute = (suite: Suite) => {
  const find = async ({ params }: Props) => {
    const { module: slug } = await params;
    return modulesOf(suite).find((m) => m.slug === slug);
  };
  return {
    generateStaticParams: () => modulesOf(suite).map((m) => ({ module: m.slug })),
    generateMetadata: async (props: Props) => {
      const m = await find(props);
      return m ? metaOf(m) : {};
    },
    Page: async (props: Props) => {
      const m = await find(props);
      if (!m) notFound();
      return <ModulePage m={m} />;
    },
  };
};

/** For a module with an address of its own, such as app/ai-copilot/page.tsx. */
export const singleModule = (slug: string) => {
  const m = findModule(slug);
  return { metadata: metaOf(m), Page: () => <ModulePage m={m} /> };
};
