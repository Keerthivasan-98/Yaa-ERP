import { LeftToYou } from '@/components/features/LeftToYou';
import { OneEntry } from '@/components/features/OneEntry';
import { type Part, PartBook } from '@/components/features/PartBook';
import { PartPanel } from '@/components/features/PartPanel';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand } from '@/components/ui/CtaBand';
import { FaqList } from '@/components/ui/FaqList';
import { Finder } from '@/components/ui/Finder';
import { Heading } from '@/components/ui/Heading';
import { TextLink } from '@/components/ui/links';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { PageIntro } from '@/components/ui/PageIntro';
import { Section } from '@/components/ui/Section';
import { BALANCES, ENTRIES, ENTRIES_NOTE, JOBS } from '@/content/features';
import { type ModuleContent, modulePath, MODULES, modulesOf } from '@/content/modules';
import { INDUSTRIES } from '@/content/pages';
import { FEATURE_FAQS } from '@/content/search';
import { pageMeta, SITE } from '@/lib/site';

export const metadata = pageMeta(
  'ERP Features: GST Billing, Inventory and CRM',
  'See everything in YAA ERP: GST billing, batch-wise inventory, purchases, collections, 52 reports, leads, subscriptions, AI Copilot and WhatsApp sharing.',
  '/features',
);

const parts = (suite: ModuleContent['suite']): Part[] =>
  modulesOf(suite).map((m) => ({
    slug: m.slug,
    name: m.name,
    icon: <ModuleIcon slug={m.slug} size="1.35rem" />,
    panel: <PartPanel m={m} />,
  }));

/** Short names for the picker, in the order of INDUSTRIES. */
const TRADES: Record<string, string> = {
  retail: 'Retail shop',
  'wholesale-distribution': 'Wholesale',
  pharmacy: 'Pharmacy',
  'agencies-services': 'Agency',
};

export default function Page() {
  return (
    <>
      <PageIntro
        tool
        trail={[{ name: 'Features' }]}
        heading="Name the job."
        marked="Find the part."
        answer="YAA ERP’s features come in two suites. Sale Management covers GST billing, stock, purchases, collections, cash and bank, and 52 reports. Client Management covers leads, quotes, subscriptions and dashboards. AI Copilot, WhatsApp sharing and staff roles work across both."
        visual={
          <Finder
            tool="find-a-feature"
            label="What do you need done?"
            tries={[
              'batch expiry',
              'split payment',
              'low stock',
              'lead follow-up',
              'renewal',
              'staff permissions',
              'e-way bill',
            ]}
            items={JOBS}
          />
        }
      />

      <Section tone="white" id="parts">
        <Heading
          title="Fifteen parts. Open any one."
          text="Pick your kind of business, and we’ll mark the three to begin with. The other twelve can wait."
        />
        <PartBook
          groups={[
            { name: 'Sale Management', text: 'Buy, stock, sell and collect', parts: parts('sale-management') },
            { name: 'Client Management', text: 'Win, bill and renew', parts: parts('client-management') },
            { name: 'In both suites', text: 'Works wherever you are', parts: parts('platform') },
          ]}
          trades={INDUSTRIES.map((i) => ({ name: TRADES[i.slug] ?? i.name, slugs: i.modules }))}
        />
      </Section>

      <Section tone="ink">
        <Heading
          onInk
          title="Type one thing. Watch the rest catch up."
          text="The parts share one set of books. Tick what happened, and see which balances move without being told."
        />
        <OneEntry entries={ENTRIES} balances={BALANCES} note={ENTRIES_NOTE} />
      </Section>

      <Section>
        <Heading
          title="Four jobs it leaves to you"
          text={
            <>
              Better to know now than on day six of the trial.{' '}
              <TextLink href="/why-yaa-erp">See when something else suits you better</TextLink>.
            </>
          }
        />
        <LeftToYou />
      </Section>

      <Section tone="white">
        <FaqList items={FEATURE_FAQS} />
      </Section>

      <CtaBand
        title="Try the three you need first."
        text="Add your firm and make a real bill. The trial is free for 7 days."
        more={{ name: 'Plan your 7 days', href: '/trial-plan' }}
      />
      <JsonLd
        data={{
          '@type': 'ItemList',
          name: `${SITE.name} features`,
          numberOfItems: MODULES.length,
          itemListElement: MODULES.map((m, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: m.name,
            description: m.summary,
            url: SITE.url + modulePath(m),
          })),
        }}
      />
    </>
  );
}
