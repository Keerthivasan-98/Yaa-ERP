'use client';
// Tick boxes that remember, and the lines that count them. Used by the checklists, the trial plan and the buying questions.
import Print from '@mui/icons-material/PrintOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import type { BuyingQuestion } from '@/content/resources';
import { track } from '@/lib/analytics';
import { useTicks } from '@/lib/ticks';

/** The whole row is the tick box, so it is easy to hit on a phone. */
export const Tick = ({ list, id, daily, children }: { list: string; id: string; daily?: boolean; children: ReactNode }) => {
  const { ids, toggle } = useTicks(list, daily);
  return (
    <Box component="label" sx={{ position: 'relative', display: 'flex', gap: 1.5, alignItems: 'flex-start', minHeight: '2.75rem', py: 0.6 }}>
      <input className="tick" type="checkbox" checked={ids.includes(id)} onChange={() => toggle(id)} /><span aria-hidden>✓</span>
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>{children}</Box>
    </Box>
  );
};

/** How far along a checklist is, with print and start again. */
export const Progress = ({ list, name, total, daily }: { list: string; name: string; total: number; daily?: boolean }) => {
  const { ids, clear, undo } = useTicks(list, daily);
  const print = () => {
    track('checklist_print', { checklist: list });
    window.print();
  };
  return (
    <Box className="no-print" sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr auto' }, alignItems: 'center', columnGap: 1, rowGap: 2, minWidth: { md: '27rem', lg: '32rem' } }}>
      <Box>
        <Box role="status" sx={{ fontWeight: 700 }}>{ids.length === total ? 'All done' : `${ids.length} of ${total} done`}</Box>
        <Box role="progressbar" aria-label={name} aria-valuemin={0} aria-valuemax={total} aria-valuenow={ids.length} sx={{ mt: 0.75, height: '0.5rem', borderRadius: '4px', bgcolor: '#dce6ea', overflow: 'hidden' }}><Box sx={{ width: `${(ids.length / total) * 100}%`, height: '100%', bgcolor: 'secondary.main', transition: 'width 0.3s' }} /></Box>
      </Box>
      {/* “Start again” turns into “Undo”. It keeps its place while there is nothing to do, so ticking the first box moves nothing. */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'row-reverse', sm: 'row' }, justifyContent: 'flex-end', gap: 1 }}>
        <Button onClick={undo ?? clear} sx={{ visibility: ids.length || undo ? 'visible' : 'hidden' }}>{undo ? 'Undo' : 'Start again'}</Button>
        <Button variant="outlined" startIcon={<Print />} onClick={print}>Print</Button>
      </Box>
    </Box>
  );
};

/** The verdict at the end of the seven-day plan. */
export const TrialScore = ({ list, total }: { list: string; total: number }) => {
  const passed = useTicks(list).ids.length;
  const verdict = passed === 0 ? 'Tick each test that passes. The answer builds up here.' : passed >= 5 ? 'It fits. Choose a plan and carry on with the same data.' : passed >= 3 ? 'Nearly. Tell us which tests failed, and we’ll say whether that can change.' : 'Not enough yet. If it stays like this on day seven, don’t buy it.';
  return (
    <Box role="status">
      <Box sx={{ fontWeight: 800, fontSize: '3.2rem', lineHeight: 1, letterSpacing: '-0.04em', color: 'secondary.main' }}>{passed} of {total}</Box>
      <Typography sx={{ mt: 1, fontWeight: 700 }}>tests passed</Typography>
      <Typography sx={{ mt: 1, color: '#b7c9d2' }}>{verdict}</Typography>
    </Box>
  );
};

const list = (names: string[]) => new Intl.ListFormat('en-IN').format(names);
/** Compares the visitor’s must-haves with what YAA ERP does, and says so when it does not fit. */
export const FitResult = ({ questions }: { questions: Pick<BuyingQuestion, 'id' | 'name' | 'ours'>[] }) => {
  const { ids, clear, undo } = useTicks('must-haves');
  const marked = questions.filter((q) => ids.includes(q.id));
  const of = (ours: BuyingQuestion['ours']) => marked.filter((q) => q.ours === ours).map((q) => q.name);
  const [no, part] = [of('no'), of('part')];
  const title = !marked.length ? 'Tick what you can’t do without.' : no.length ? 'We’re not the right choice today.' : part.length ? 'Close. Ask us about one thing first.' : 'YAA ERP covers all of it.';
  const text = !marked.length ? 'We’ll tell you here whether YAA ERP covers it, even when the answer is no.'
    : no.length ? `YAA ERP doesn’t do this yet: ${list(no)}.`
    : part.length ? `It covers part of this: ${list(part)}.`
    : `You marked ${marked.length}: ${list(marked.map((q) => q.name))}. Try them with your own data.`;
  return (
    <Box sx={{ position: 'sticky', bottom: { xs: '0.75rem', md: '1.25rem' }, zIndex: 2, mt: 3, bgcolor: 'primary.dark', color: '#fff', borderRadius: '6px', borderTop: '4px solid #ffc24b', px: { xs: 2, md: 3 }, py: { xs: 1.75, md: 2 }, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1rem 2rem -0.75rem rgba(14, 42, 56, 0.6)' }}>
      <Box role="status" sx={{ flex: '1 1 18rem' }}><Box sx={{ fontWeight: 800, fontSize: '1.15rem', color: 'secondary.main' }}>{title}</Box><Box>{text}</Box></Box>
      {marked.length || undo ? <Button color="inherit" variant="outlined" onClick={undo ?? clear}>{undo ? 'Undo' : 'Clear'}</Button> : null}
    </Box>
  );
};
