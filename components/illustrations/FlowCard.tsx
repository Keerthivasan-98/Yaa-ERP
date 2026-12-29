import ArrowDownward from '@mui/icons-material/ArrowDownward';
import Box from '@mui/material/Box';
import { FLOW } from '@/content/pages';
import { COLOR } from '@/lib/tokens';
import { CaptionedScreen } from './Screen';
import { mono } from './styles';

export const FlowCard = () => (
  <CaptionedScreen title="One sale, start to finish">
    <Box className="seq" sx={{ p: 2.5 }}>
      {FLOW.slice(0, 5).map(([name, no], i) => (
        <Box key={name}>
          {i ? (
            <Box sx={{ pl: 1.5, color: COLOR.steel, lineHeight: 0, py: 0.4 }}>
              <ArrowDownward sx={{ fontSize: 18 }} />
            </Box>
          ) : null}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              px: 1.75,
              py: 1.1,
              borderRadius: '4px',
              bgcolor: i === 4 ? 'secondary.main' : COLOR.panel,
              fontWeight: 700,
            }}
          >
            <span>{name}</span>
            <Box component="span" sx={{ ...mono, fontWeight: 400 }}>
              {no}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  </CaptionedScreen>
);
