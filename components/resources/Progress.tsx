'use client';
import Print from '@mui/icons-material/PrintOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTicks } from '@/hooks/useTicks';
import { track } from '@/lib/analytics';
import { COLOR } from '@/lib/tokens';

/** How far along a checklist is, with print and start again. */
export const Progress = ({
  list,
  name,
  total,
  daily,
}: {
  list: string;
  name: string;
  total: number;
  daily?: boolean;
}) => {
  const { ids, clear, undo } = useTicks(list, daily);
  const print = () => {
    track('checklist_print', { checklist: list });
    window.print();
  };
  return (
    <Box
      className="no-print"
      sx={{
        display: 'grid',
        gridTemplateColumns: { sm: '1fr auto' },
        alignItems: 'center',
        columnGap: 1,
        rowGap: 2,
        minWidth: { md: '27rem', lg: '32rem' },
      }}
    >
      <Box>
        <Box role="status" sx={{ fontWeight: 700 }}>
          {ids.length === total ? 'All done' : `${ids.length} of ${total} done`}
        </Box>
        <Box
          role="progressbar"
          aria-label={name}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={ids.length}
          sx={{ mt: 0.75, height: '0.5rem', borderRadius: '4px', bgcolor: COLOR.tintStrong, overflow: 'hidden' }}
        >
          <Box
            sx={{
              width: `${(ids.length / total) * 100}%`,
              height: '100%',
              bgcolor: 'secondary.main',
              transition: 'width 0.3s',
            }}
          />
        </Box>
      </Box>
      {/* “Start again” turns into “Undo”. It keeps its place while there is nothing to do, so ticking the first box moves nothing. */}
      <Box
        sx={{ display: 'flex', flexDirection: { xs: 'row-reverse', sm: 'row' }, justifyContent: 'flex-end', gap: 1 }}
      >
        <Button onClick={undo ?? clear} sx={{ visibility: ids.length || undo ? 'visible' : 'hidden' }}>
          {undo ? 'Undo' : 'Start again'}
        </Button>
        <Button variant="outlined" startIcon={<Print />} onClick={print}>
          Print
        </Button>
      </Box>
    </Box>
  );
};
