import { notFound } from 'next/navigation';
import { ModulePage } from '@/components/ModulePage';
import { modulesOf } from '@/content/modules';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ module: string }> };
const find = async ({ params }: Props) => {
  const { module: slug } = await params;
  return modulesOf('client-management').find((m) => m.slug === slug);
};

export const dynamicParams = false;
export const generateStaticParams = () => modulesOf('client-management').map((m) => ({ module: m.slug }));

export async function generateMetadata(props: Props) {
  const m = await find(props);
  return m ? pageMeta(m.metaTitle, m.metaDescription, `/client-management/${m.slug}`) : {};
}

export default async function Page(props: Props) {
  const m = await find(props);
  if (!m) notFound();
  return <ModulePage m={m} />;
}
