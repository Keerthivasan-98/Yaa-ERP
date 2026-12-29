import Box from '@mui/material/Box';
import { Num } from '@/components/motion/Num';
import { COLOR } from '@/lib/tokens';
import { Bubble } from './Bubble';
import { CaptionedScreen } from './Screen';

export const CopilotCard = () => (
  <CaptionedScreen title="AI Copilot">
    <Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Bubble mine>Which customers are more than 30 days late?</Bubble>
      <Bubble>
        Two customers owe ₹72,400 in total.
        <Box
          sx={{
            mt: 1,
            '& > div': {
              display: 'flex',
              justifyContent: 'space-between',
              gap: 3,
              py: 0.6,
              borderTop: `1px solid ${COLOR.lineBlue}`,
            },
          }}
        >
          <div>
            <span>Customer A, 41 days</span>
            <b>
              <Num>₹48,900</Num>
            </b>
          </div>
          <div>
            <span>Customer B, 33 days</span>
            <b>
              <Num>₹23,500</Num>
            </b>
          </div>
        </Box>
      </Bubble>
      <Bubble mine>Email them a reminder</Bubble>
      <Box sx={{ border: `2px solid ${COLOR.gold}`, borderRadius: '6px', p: 1.75 }}>
        <Box sx={{ fontWeight: 700 }}>Send 2 emails?</Box>
        <Box sx={{ color: 'text.secondary', my: 0.5 }}>Check the preview first. Nothing is sent until you confirm.</Box>
        <Box aria-hidden sx={{ display: 'flex', gap: 1, mt: 1.25, fontWeight: 700 }}>
          <Box sx={{ bgcolor: 'primary.main', color: '#fff', px: 1.75, py: 0.75, borderRadius: '4px' }}>Confirm</Box>
          <Box sx={{ border: `1px solid ${COLOR.lineStrong}`, px: 1.75, py: 0.75, borderRadius: '4px' }}>Cancel</Box>
        </Box>
      </Box>
    </Box>
  </CaptionedScreen>
);
