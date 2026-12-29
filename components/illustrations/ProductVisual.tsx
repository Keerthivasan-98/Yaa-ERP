import { BILLED, SOLD } from '@/content/answers';
import type { Visual } from '@/content/modules';
import { HEADING_SCREENS } from '@/content/samples';
import { AccessLevels } from './AccessLevels';
import { Bill } from './Bill';
import { CopilotCard } from './CopilotCard';
import { FlowCard } from './FlowCard';
import { MonthBars } from './MonthBars';
import { Rows } from './Rows';
import { CaptionedScreen } from './Screen';
import { WhatsAppCard } from './WhatsAppCard';

/** The picture beside the heading of a module. Plain lists come from content/samples.ts. */
export const ProductVisual = ({ kind }: { kind: Visual }) => {
  switch (kind) {
    case 'bill':
      return <Bill />;
    case 'flow':
      return <FlowCard />;
    case 'reports':
      return (
        <CaptionedScreen title="Sales and purchases, last 6 months" tip="Pick a month.">
          <MonthBars {...SOLD} />
        </CaptionedScreen>
      );
    case 'revenue':
      return (
        <CaptionedScreen title="Client revenue, last 6 months" tip="Pick a month.">
          <MonthBars {...BILLED} />
        </CaptionedScreen>
      );
    case 'levels':
      return <AccessLevels />;
    case 'copilot':
      return <CopilotCard />;
    case 'whatsapp':
      return <WhatsAppCard />;
    default: {
      const { title, lines } = HEADING_SCREENS[kind];
      return (
        <CaptionedScreen title={title}>
          <Rows lines={lines} />
        </CaptionedScreen>
      );
    }
  }
};
