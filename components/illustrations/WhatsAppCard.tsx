import PictureAsPdf from '@mui/icons-material/PictureAsPdf';
import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';
import { CaptionedScreen } from './Screen';
import { SMALL } from './styles';

export const SharedPdf = () => (
  <Box
    className="seq seq--chat"
    sx={{ p: 2.5, bgcolor: COLOR.panel, display: 'flex', flexDirection: 'column', gap: 1.25 }}
  >
    <Box sx={{ alignSelf: 'flex-end', width: 'min(100%, 300px)', bgcolor: '#fff', borderRadius: '6px', p: 1.25 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, bgcolor: COLOR.mist, p: 1.5, borderRadius: '4px' }}>
        <PictureAsPdf sx={{ color: 'error.main' }} />
        <Box>
          <Box sx={{ fontWeight: 700 }}>INV-0042.pdf</Box>
          <Box sx={{ color: 'text.secondary', fontSize: SMALL }}>Tax invoice, 1 page</Box>
        </Box>
      </Box>
      <Box sx={{ mt: 1 }}>Your invoice for ₹12,980. Thank you.</Box>
    </Box>
    <Box sx={{ alignSelf: 'flex-start', bgcolor: '#fff', borderRadius: '6px', px: 1.75, py: 1.1 }}>
      Received. Paying the balance tomorrow.
    </Box>
  </Box>
);

export const WhatsAppCard = () => (
  <CaptionedScreen title="Shared on WhatsApp">
    <SharedPdf />
  </CaptionedScreen>
);
