import ArrowDownward from '@mui/icons-material/ArrowDownward';
import Box from '@mui/material/Box';
import type { Picture as Kind } from '@/content/pages';
import { MOMENT_SHOTS } from '@/content/samples';
import { COLOR } from '@/lib/tokens';
import { Bubble } from './Bubble';
import { Paper } from './Paper';
import { Picture } from './Picture';
import { Screen } from './Screen';
import { SharedPdf } from './WhatsAppCard';

/** An estimate that turns into a tax invoice. */
const Converted = () => (
  <Box className="seq" sx={{ display: 'grid', gap: 1 }}>
    <div className="extra">
      <Paper title="Estimate" no="EST-0018" rows={[['2 items', '₹12,980']]} />
    </div>
    <Box className="extra" sx={{ justifySelf: 'center', lineHeight: 0, color: 'primary.main' }}>
      <ArrowDownward />
    </Box>
    <Paper title="Tax invoice" no="INV-0042" rows={[['2 items', '₹12,980']]} total={['Typed again', 'Nothing']} />
  </Box>
);

const AskedInChat = () => (
  <Screen title="AI Copilot">
    <Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Bubble mine>Who hasn’t paid this month?</Bubble>
      <Bubble wide>
        Two customers owe ₹72,400 in total.
        <Box
          sx={{
            mt: 1,
            '& > div': {
              display: 'flex',
              justifyContent: 'space-between',
              columnGap: { xs: 1.5, sm: 3 },
              whiteSpace: 'nowrap',
              py: 0.6,
              borderTop: `1px solid ${COLOR.lineBlue}`,
            },
          }}
        >
          <div>
            <span>Customer A, 41 days</span>
            <b>₹48,900</b>
          </div>
          <div>
            <span>Customer B, 33 days</span>
            <b>₹23,500</b>
          </div>
        </Box>
      </Bubble>
    </Box>
  </Screen>
);

/** The picture of one moment in a day. Most are described in content/samples.ts. */
export const MomentPicture = ({ kind }: { kind: Kind }) => {
  switch (kind) {
    case 'convert':
      return <Converted />;
    case 'ask':
      return <AskedInChat />;
    case 'share':
      return (
        <Screen title="Shared on WhatsApp">
          <SharedPdf />
        </Screen>
      );
    default:
      return <Picture shot={MOMENT_SHOTS[kind]} />;
  }
};
