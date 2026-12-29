'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTicks } from '@/hooks/useTicks';
import { COLOR } from '@/lib/tokens';

/** The verdict at the end of the seven-day plan. */
export const TrialScore = ({ list, total }: { list: string; total: number }) => {
  const passed = useTicks(list).ids.length;
  const verdict =
    passed === 0
      ? 'Tick each test that passes. The answer builds up here.'
      : passed >= 5
        ? 'It fits. Choose a plan and carry on with the same data.'
        : passed >= 3
          ? 'Nearly. Tell us which tests failed, and we’ll say whether that can change.'
          : 'Not enough yet. If it stays like this on day seven, don’t buy it.';
  return (
    <Box role="status">
      <Box
        sx={{ fontWeight: 800, fontSize: '3.2rem', lineHeight: 1, letterSpacing: '-0.04em', color: 'secondary.main' }}
      >
        {passed} of {total}
      </Box>
      <Typography sx={{ mt: 1, fontWeight: 700 }}>tests passed</Typography>
      <Typography sx={{ mt: 1, color: COLOR.inkSoft }}>{verdict}</Typography>
    </Box>
  );
};
