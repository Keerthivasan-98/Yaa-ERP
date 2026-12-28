// Blocks for the Resources pages: tool cards, the problem picker, checklists and the trial plan. The paper ones are in desk.tsx.
import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CHECKLISTS, PROBLEMS, TRIAL } from '@/content/resources';
import { type Tool, TOOLS, toolPath } from '@/content/tools';
import { SlugIcon } from './icons';
import { ButtonLink, TextLink } from './links';
import { Reveal } from './motion';
import { Panels } from './Panels';
import { Sheet } from './Sheet';
import { Progress, Tick, TrialScore } from './Ticks';

const LIST = { listStyle: 'none', m: 0, p: 0 } as const;

/** One card per tool, ending with a sum it has already done. */
export const ToolCards = ({ tools = TOOLS }: { tools?: Tool[] }) => (
  <Reveal component="ul" sx={{ ...LIST, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2 }}>
    {tools.map((t) => (
      <Box component="li" key={t.slug} className="lift" sx={{ position: 'relative', display: 'flex', flexDirection: 'column', bgcolor: '#fff', border: '1px solid #dddddd', borderRadius: '6px', overflow: 'hidden' }}>
        <Box sx={{ flex: 1, p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><SlugIcon slug={t.slug} /><ArrowForward aria-hidden className="go" sx={{ color: 'primary.main' }} /></Box>
          <Typography component="h3" variant="h3" sx={{ mt: 2 }}><TextLink className="stretch" href={toolPath(t.slug)} color="inherit" underline="hover">{t.name}</TextLink></Typography>
          <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t.summary}</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', columnGap: 2, bgcolor: '#e1ebef', color: 'primary.main', px: { xs: 2.5, md: 3.5 }, py: 1.75, fontVariantNumeric: 'tabular-nums' }}><span>{t.sample[0]}</span><Box component="b" sx={{ fontSize: '1.15rem', fontWeight: 800 }}>{t.sample[1]}</Box></Box>
      </Box>
    ))}
  </Reveal>
);

/** Six complaints on the left, a slip with three steps on the right. */
export const ProblemPicker = () => (
  <Panels beside label="What’s bothering you today?" tabs={PROBLEMS.map((p) => ({ id: p.id, name: `“${p.say}”` }))}>
    {PROBLEMS.map((p) => (
      <Sheet key={p.id} title="What to do" rows={[['To start today', '₹0']]} gold={0}>
        <Box component="ol" sx={{ ...LIST, mb: 2 }}>
          {p.steps.map((s) => (
            <Box component="li" key={s.when} className="lift" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr auto', columnGap: 2, alignItems: 'center', py: { xs: 1.75, lg: 2.25 }, borderBottom: '1px solid #dddddd', '&&:hover': { boxShadow: 'none', transform: 'none' } }}>
              <Box>
                <Box sx={{ color: '#5a6870', fontSize: '0.92rem', fontWeight: 600 }}>{s.when}</Box>
                <TextLink className="stretch" href={s.href} event="cta_click" place="resources_picker" underline="hover" sx={{ fontWeight: 700, fontSize: '1.12rem' }}>{s.name}</TextLink>
                <Box sx={{ mt: 0.25, color: 'text.secondary' }}>{s.text}</Box>
              </Box>
              <ArrowForward aria-hidden className="go" sx={{ color: 'primary.main' }} />
            </Box>
          ))}
        </Box>
      </Sheet>
    ))}
  </Panels>
);

/** Six lists, one sheet of paper at a time. Only the open sheet is printed. */
export const Checklists = () => (
  <Panels label="Checklists" tabs={CHECKLISTS.map((c) => ({ id: c.id, name: c.name }))}>
    {CHECKLISTS.map((c) => (
      <Box key={c.id} sx={{ bgcolor: '#fff', border: '1px solid #cfd8dc', borderRadius: '2px', boxShadow: '0 1.25rem 2.5rem -1.25rem rgba(14, 42, 56, 0.35)' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr auto' }, gap: { xs: 2, md: 6 }, alignItems: 'center', px: { xs: 2, sm: 3, lg: 4 }, pt: { xs: 2.5, lg: 3.5 }, pb: 2, borderBottom: '2.5px solid #153a4c' }}>
          <Box><Typography variant="h2" sx={{ fontSize: 'clamp(1.4rem, 1.2rem + 1vw, 2.1rem)' }}>{c.name}</Typography><Box sx={{ mt: 0.5, color: 'text.secondary' }}>{c.when}</Box></Box>
          <Progress list={c.id} name={c.name} total={c.steps.length} daily={c.daily} />
        </Box>
        <Box component="ol" sx={{ ...LIST, display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, gridTemplateRows: { md: `repeat(${Math.ceil(c.steps.length / 2)}, auto)` }, gridAutoFlow: { md: 'column' }, columnGap: 6, px: { xs: 2, sm: 3, lg: 4 }, py: 1 }}>
          {c.steps.map((s, i) => (
            <Box component="li" key={s.do} sx={{ py: 1, borderBottom: '1px solid #e3e8eb' }}>
              <Tick list={c.id} id={String(i)} daily={c.daily}><Box component="b" sx={{ display: 'block', fontSize: '1.08rem' }}>{s.do}</Box><Box component="span" sx={{ color: 'text.secondary' }}>{s.why}</Box></Tick>
            </Box>
          ))}
        </Box>
        <Box className="no-print" sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 0.5, alignItems: 'center', justifyContent: 'space-between', bgcolor: '#e1ebef', px: { xs: 2, sm: 3, lg: 4 }, py: 2 }}>
          <Box sx={{ flex: '1 1 20rem' }}><b>In YAA ERP:</b> {c.app.text}</Box>
          <TextLink href={c.app.href} event="cta_click" place="checklist" sx={{ fontWeight: 700, py: 0.75 }}>{c.app.name}</TextLink>
        </Box>
      </Box>
    ))}
  </Panels>
);

/** Seven days for shops, seven for service firms. The eighth card adds up the tests that passed. */
export const TrialDays = () => (
  <Panels label="What kind of business do you run?" tabs={TRIAL.map((t) => ({ id: t.id, name: t.name }))}>
    {TRIAL.map((t) => (
      <Reveal key={t.id} component="ol" sx={{ ...LIST, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
        {t.days.map((d, i) => (
          <Box component="li" key={d.title} sx={{ display: 'flex', flexDirection: 'column', bgcolor: '#fff', border: '1px solid #cfd8dc', borderRadius: '6px', overflow: 'hidden' }}>
            <Box sx={{ p: { xs: 2.5, xl: 3 }, flex: 1 }}>
              <Box component="span" sx={{ display: 'inline-block', bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 800, px: 1.25, py: 0.25 }}>Day {i + 1}</Box>
              <Typography component="h3" variant="h3" sx={{ mt: 1.5 }}>{d.title}</Typography>
              <Box component="ul" sx={{ m: 0, mt: 1.25, pl: 2.25, display: 'grid', gap: 0.75, color: 'text.secondary' }}>{d.jobs.map((j) => <li key={j}>{j}</li>)}</Box>
              <TextLink href={d.href} sx={{ display: 'inline-block', mt: 1.25, py: 0.75, fontWeight: 700 }}>{d.name}</TextLink>
            </Box>
            <Box sx={{ bgcolor: '#e1ebef', px: { xs: 2.5, xl: 3 }, py: 1.25 }}><Tick list={`trial-${t.id}`} id={String(i)}><b>It passes if:</b> {d.pass}</Tick></Box>
          </Box>
        ))}
        <Box component="li" sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: '6px', p: { xs: 2.5, xl: 3 }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 3 }}><TrialScore list={`trial-${t.id}`} total={t.days.length} /><Box><ButtonLink href="/contact" place="trial_score" variant="contained" color="secondary">Tell us how it went</ButtonLink></Box></Box>
      </Reveal>
    ))}
  </Panels>
);

export const VERDICTS = { yes: ['Yes', '#e1f0e5', '#116a33'], part: ['Partly', '#f7edd8', '#8a5100'], no: ['No', '#f9e3e3', '#c0262d'] } as const;
/** A small table to keep by the till. Numbers are worked out by the same functions as the tool. */
export const Reckoner = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', bgcolor: '#fff', border: '1px solid #cfd8dc', fontVariantNumeric: 'tabular-nums', fontSize: 'clamp(0.875rem, 0.45rem + 1.9vw, 1.05rem)', '& th, & td': { px: 'clamp(0.3rem, 1.8vw, 1.5rem)', py: { xs: 1.1, md: 1.4 }, textAlign: 'right' }, '& th:first-of-type': { textAlign: 'left' }, '& thead th': { bgcolor: 'primary.main', color: '#fff', fontWeight: 700, verticalAlign: 'bottom' }, '& tbody tr': { borderTop: '1px solid #dddddd' }, '& tbody tr:nth-of-type(even)': { bgcolor: '#f2f5f7' } }}>
    <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map(([first, ...cells]) => <tr key={first}><th scope="row">{first}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
  </Box>
);
