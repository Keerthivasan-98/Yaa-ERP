// Content blocks used on the home, suite, industry and module pages.
import ArrowForward from '@mui/icons-material/ArrowForward';
import AutoAwesome from '@mui/icons-material/AutoAwesome';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Check, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { ANSWERS } from '@/content/answers';
import { EVERYWHERE, FLOORS } from '@/content/floor';
import { LINKS } from '@/content/links';
import { findModule, type ModuleContent, modulePath } from '@/content/modules';
import type { Moment } from '@/content/pages';
import { AskBox } from './AskBox';
import { Floor } from './Floor';
import { SlugIcon } from './icons';
import { ButtonLink, TextLink } from './links';
import { Num, Reveal } from './motion';
import { Moments } from './scenes/Moments';
import { Reply } from './shots';
import s from './story.module.css';
import { Heading, ModuleIcon } from './ui';
import { MomentPicture } from './visuals';
import { whole } from '@/lib/text';

/** The same job without and with YAA ERP. A real table, so search and answer engines can read the pairs. */
export const Swaps = ({ rows }: { rows: string[][] }) => (
  <table className={s.swaps} role="table">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Before</th><th scope="col" role="columnheader">With YAA ERP</th></tr></thead>
    <Reveal component="tbody" role="rowgroup">
      {rows.map(([before, after]) => (
        <tr key={before} role="row">
          <td role="cell" className={s.before}><div className="torn"><span className={s.tag}><X aria-hidden className="draw" strokeWidth={3} width="1.4rem" height="1.4rem" />Before</span>{before}</div></td>
          <td role="cell" className={s.after}><div><b><Check aria-hidden className="draw" strokeWidth={4} width="1.5rem" height="1.5rem" />With YAA ERP</b>{after}</div></td>
        </tr>
      ))}
    </Reveal>
  </table>
);

export const HowTo = ({ q, steps }: ModuleContent['howTo']) => (
  <>
    <Heading title={q} />
    <div className={s.way}>
      <Reveal component="ol" className={s.steps} data-long={steps.length > 4 ? '' : undefined} style={{ '--count': steps.length } as object}>
        {steps.map((step, i) => <li key={step}><b aria-hidden>{i + 1}</b><span>{whole(step)}</span></li>)}
      </Reveal>
    </div>
  </>
);

/** A worked example, printed on a slip that comes out of the edge of the section. */
export const Example = ({ title, rows, note }: ModuleContent['example']) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { md: 'minmax(0, 1fr) minmax(0, 1.25fr)' }, columnGap: 'clamp(2rem, 5vw, 7rem)', rowGap: 3, alignItems: 'center' }}>
    <Box>
      <Typography variant="h2" sx={{ textWrap: 'balance' }}>{title}</Typography>
      <Typography sx={{ mt: 2, fontSize: { md: '1.12rem' }, maxWidth: '36rem' }}>{note}</Typography>
      <Typography variant="body2" sx={{ mt: 1.5, color: '#4a5a63' }}>Example with made-up figures.</Typography>
    </Box>
    <Reveal sx={{ filter: 'drop-shadow(0 1rem 1.25rem rgba(14, 42, 56, 0.2))' }}>
      <div className="slot"><Box className="feed torn" sx={{ bgcolor: '#fff', px: { xs: 2, sm: 3.5, lg: 4.5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 5 } }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums', fontSize: { xs: '1rem', sm: '1.08rem', xl: '1.15rem' }, '& th, & td': { py: { xs: 1.35, sm: 1.6 }, px: { xs: 1, sm: 1.5 }, borderBottom: '1px dashed #b9cbd4', verticalAlign: 'baseline' }, '& th': { textAlign: 'left', fontWeight: 500 }, '& td': { textAlign: 'right', fontWeight: 700 }, '& .gold > *': { color: 'primary.main', fontWeight: 800, borderBottom: 0 } }}>
          <tbody>{rows.map(([k, v], i) => <tr key={k} className={i === rows.length - 1 ? 'gold' : undefined} style={{ '--i': 24 } as object}><th scope="row">{k}</th><td><Num>{v}</Num></td></tr>)}</tbody>
        </Box>
      </Box></div>
    </Reveal>
  </Box>
);

export const AskCopilot = ({ questions, title = 'Or just ask.', text = 'AI Copilot answers from your own data, within what your role can see. Tap a question and watch.', event = 'module_ask' }: { questions: string[]; title?: ReactNode; text?: string; event?: string }) => (
  <AskBox icon={<AutoAwesome aria-hidden sx={{ fontSize: '1.3rem' }} />} items={questions.map((q) => ({ q, answer: <Reply {...ANSWERS[q]} />, email: ANSWERS[q].email }))}>
    <Typography variant="h2" sx={{ textWrap: 'balance' }}>{title}</Typography>
    <Typography sx={{ mt: 2, mb: 2.5, color: '#b7c9d2', maxWidth: '34rem' }}>{text}</Typography>
    <ButtonLink href="/ai-copilot" place={event} variant="outlined" color="inherit" endIcon={<ArrowForward />}>Meet AI Copilot</ButtonLink>
  </AskBox>
);

/** What a part hands to the next ones, as stations on a belt. On a module page the first station is the page itself. */
export const Handover = ({ slug, here }: { slug: string; here?: ModuleContent }) => (
  <Reveal component="ul" className={s.belt} style={{ '--count': LINKS[slug].length + (here ? 1 : 0) } as object}>
    {here ? <li className={s.here}><SlugIcon slug={here.slug} onInk /><div><strong>{here.name}</strong><p>You’re looking at it. Here’s what it works with.</p></div></li> : null}
    {LINKS[slug].map(([to, why]) => {
      const m = findModule(to);
      return <li key={to} className="lift"><ModuleIcon slug={to} /><div><TextLink className="stretch" href={modulePath(m)} color="inherit" underline="hover">{m.name}</TextLink><p>{why}</p></div><ArrowForward aria-hidden className="go" sx={{ color: 'primary.main' }} /></li>;
    })}
  </Reveal>
);

/** The parts of a suite in the rooms where they are used. */
export const SuiteFloor = ({ suite }: { suite: keyof typeof FLOORS }) => (
  <Floor
    shape={suite === 'sale-management' ? 'shop' : 'office'}
    events={FLOORS[suite].events}
    rooms={FLOORS[suite].rooms.map(({ slugs, picture, ...room }) => ({
      ...room,
      picture: picture ? <MomentPicture kind={picture} /> : undefined,
      parts: slugs.map((slug) => {
        const m = findModule(slug);
        return (
          <div key={slug} className={s.part}><Box className="lift" sx={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto', columnGap: 1.5, alignItems: 'center', height: '100%', bgcolor: '#fff', border: '1px solid #cfd8dc', borderRadius: '6px', p: 1.5 }}>
            <ModuleIcon slug={slug} />
            <Box className={s.what}><TextLink className="stretch" href={modulePath(m)} color="inherit" underline="hover" sx={{ fontWeight: 700, fontSize: '1.08rem', lineHeight: 1.3 }}>{m.name}</TextLink><Typography variant="body2" sx={{ mt: 0.25, color: 'text.secondary' }}>{m.summary}</Typography></Box>
            <ArrowForward aria-hidden className="go" sx={{ color: 'primary.main', fontSize: '1.3rem', justifySelf: 'end' }} />
          </Box></div>
        );
      }),
    }))}
  />
);

/** What comes with every account, by the place where you meet it. */
export const Everywhere = () => (
  <Reveal component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { md: 'repeat(3, 1fr)' }, gap: { xs: 1.5, lg: 2 } }}>
    {EVERYWHERE.map(([slug, where, why]) => {
      const m = findModule(slug);
      return (
        <Box component="li" key={slug} className="lift" sx={{ display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: 2, alignItems: 'start', bgcolor: 'primary.main', color: '#fff', borderRadius: '6px', p: { xs: 2.25, lg: 3.5 } }}>
          <Box sx={{ '& .ico': { bgcolor: 'primary.light', color: 'secondary.main' } }}><ModuleIcon slug={slug} size="1.8rem" /></Box>
          <Box>
            <Box sx={{ color: 'secondary.main', fontWeight: 700 }}>{where}</Box>
            <Typography variant="h3" sx={{ mt: 0.25, fontSize: 'clamp(1.2rem, 1.05rem + 0.5vw, 1.6rem)' }}><TextLink className="stretch" href={modulePath(m)} color="inherit" underline="hover">{m.name}</TextLink></Typography>
            <Typography sx={{ mt: 1, color: '#b7c9d2' }}>{why}</Typography>
          </Box>
        </Box>
      );
    })}
  </Reveal>
);

/** A day (or a client’s first year) told through the modules, as a pile of cards. */
export const DayLine = ({ moments }: { moments: Moment[] }) => (
  <>
    <Moments moments={moments} deck />
    <Typography variant="body2" sx={{ mt: 1.5, color: '#4a5a63' }}>Shown with sample data.</Typography>
  </>
);

