'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import type { BuyingQuestion } from '@/content/resources';
import { useTicks } from '@/hooks/useTicks';
import { COLOR } from '@/lib/tokens';

const list = (names: string[]) => new Intl.ListFormat('en-IN').format(names);

/** Compares the visitor’s must-haves with what YAA ERP does, and says so when it does not fit. */
export const FitResult = ({ questions }: { questions: Pick<BuyingQuestion, 'id' | 'name' | 'ours'>[] }) => {
  const { ids, clear, undo } = useTicks('must-haves');
  const marked = questions.filter((q) => ids.includes(q.id));
  const of = (ours: BuyingQuestion['ours']) => marked.filter((q) => q.ours === ours).map((q) => q.name);
  const [no, part] = [of('no'), of('part')];
  const title = !marked.length
    ? 'Tick what you can’t do without.'
    : no.length
      ? 'We’re not the right choice today.'
      : part.length
        ? 'Close. Ask us about one thing first.'
        : 'YAA ERP covers all of it.';
  const text = !marked.length
    ? 'We’ll tell you here whether YAA ERP covers it, even when the answer is no.'
    : no.length
      ? `YAA ERP doesn’t do this yet: ${list(no)}.`
      : part.length
        ? `It covers part of this: ${list(part)}.`
        : `You marked ${marked.length}: ${list(marked.map((q) => q.name))}. Try them with your own data.`;
  return (
    <Box
      sx={{
        position: 'sticky',
        bottom: { xs: '0.75rem', md: '1.25rem' },
        zIndex: 2,
        mt: 3,
        bgcolor: 'primary.dark',
        color: '#fff',
        borderRadius: '6px',
        borderTop: `4px solid ${COLOR.gold}`,
        px: { xs: 2, md: 3 },
        py: { xs: 1.75, md: 2 },
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1.5,
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 1rem 2rem -0.75rem rgba(14, 42, 56, 0.6)',
      }}
    >
      <Box role="status" sx={{ flex: '1 1 18rem' }}>
        <Box sx={{ fontWeight: 800, fontSize: '1.15rem', color: 'secondary.main' }}>{title}</Box>
        <Box>{text}</Box>
      </Box>
      {marked.length || undo ? (
        <Button color="inherit" variant="outlined" onClick={undo ?? clear}>
          {undo ? 'Undo' : 'Clear'}
        </Button>
      ) : null}
    </Box>
  );
};
