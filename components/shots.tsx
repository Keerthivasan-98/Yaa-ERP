// Draws the sample pictures described in content/proofs.ts.
import ArrowDownward from '@mui/icons-material/ArrowDownward';
import PictureAsPdf from '@mui/icons-material/PictureAsPdf';
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import type { Answer } from '@/content/answers';
import type { Line, Proof, Say, Shot, Sum, Tone } from '@/content/proofs';
import { Num } from './motion';
import type { ProofItem } from './Proofs';
import type { ShownProps } from './Shown';
import { Bubble, Chip, mono, Paper, type Row, Rows, Screen, SMALL, Total } from './visuals';

const line = '1px solid #dddddd';
const toRow = ([name, sub, value = '', chip, hot]: Line): Row => {
  const at = chip ? chip.indexOf(':') : 0;
  return { name, sub, value, hot, ...(chip ? { chip: [chip.slice(0, at) as Tone, chip.slice(at + 1)] as Row['chip'] } : {}) };
};
const Foot = ({ total }: { total?: Sum }) => (total ? <Total name={total[0]} value={total[1]} /> : null);

/** One measure, so one colour. The bar the picture is about is darker and sits on gold. */
const Bars = ({ of, flat }: { of: Extract<Shot, { bars: string }>['of']; flat?: boolean }) => {
  const most = Math.max(...of.map((b) => b[1]));
  return (
    <Box component="ul" className="seq" sx={{ listStyle: 'none', m: 0, p: 0, py: flat ? 0 : 1 }}>
      {of.map(([name, value, text, hot]) => (
        <Box component="li" key={name} sx={{ px: flat ? 0 : 2.5, py: flat ? 0.75 : 1.1, ...(hot ? { bgcolor: '#ffefcb', boxShadow: 'inset 4px 0 #ffc24b' } : {}) }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontVariantNumeric: 'tabular-nums' }}><span>{name}</span><b><Num>{text}</Num></b></Box>
          <Box aria-hidden className="grow-x" sx={{ mt: 0.75, height: '0.625rem', width: `${(value / most) * 100}%`, bgcolor: hot ? 'primary.main' : '#5a8296', borderRadius: '0 4px 4px 0' }} />
        </Box>
      ))}
    </Box>
  );
};

const Columns = ({ of, flat }: { of: Extract<Shot, { cols: string }>['of']; flat?: boolean }) => {
  const most = Math.max(...of.map((c) => c[1]));
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, px: flat ? 0 : 2.5, pt: flat ? 0.5 : 2, pb: flat ? 0 : 1.75, display: 'grid', gridTemplateColumns: `repeat(${of.length}, 1fr)`, textAlign: 'center', fontVariantNumeric: 'tabular-nums' }}>
      {of.map(([name, value], i) => (
        <Box component="li" key={name} sx={{ minWidth: 0 }}>
          <Box sx={{ height: '9.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', px: 0.5, borderBottom: '1px solid #b9cbd4' }}>
            <b>{value}</b><Box aria-hidden className="grow" sx={{ mx: 'auto', width: 'min(100%, 2.5rem)', height: `${(value / most) * 78}%`, bgcolor: '#5a8296', borderRadius: '4px 4px 0 0', animationDelay: `${120 + i * 70}ms` }} />
          </Box>
          <Box sx={{ mt: 0.75, fontSize: SMALL, color: 'text.secondary' }}>{name}</Box>
        </Box>
      ))}
    </Box>
  );
};

/** Each way to pay keeps its look. Credit is striped, because that money has not come in yet. */
const PAY = { Cash: { background: '#ffc24b' }, UPI: { background: '#5a8296' }, 'Bank transfer': { background: '#153a4c' }, Credit: { background: 'repeating-linear-gradient(-45deg, #c9d6dc 0 5px, #fff 5px 10px)', boxShadow: 'inset 0 0 0 2px #5a6870' } };
const Split = ({ parts }: { parts: Extract<Shot, { split: string }>['parts'] }) => (
  <Box sx={{ p: 2.5 }}>
    <Box aria-hidden className="grow-x" sx={{ display: 'flex', gap: '2px', height: '2.75rem', borderRadius: '4px', overflow: 'hidden' }}>{parts.map(([name, amount]) => <div key={name} style={{ flex: `${amount} 1 0`, ...PAY[name] }} />)}</Box>
    <Box component="ul" className="seq" sx={{ listStyle: 'none', m: 0, mt: 1.5, p: 0, fontVariantNumeric: 'tabular-nums' }}>
      {parts.map(([name, amount]) => <Box component="li" key={name} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, py: 0.9, borderBottom: line }}><Box aria-hidden sx={{ width: '1rem', height: '1rem', borderRadius: '3px' }} style={PAY[name]} /><Box component="span" sx={{ flex: 1 }}>{name}</Box><b><Num>{`₹${amount.toLocaleString('en-IN')}`}</Num></b></Box>)}
    </Box>
  </Box>
);

const Road = ({ stops }: { stops: Sum[] }) => (
  <Box component="ol" className="seq" sx={{ listStyle: 'none', m: 0, p: 2.5 }}>
    {stops.map(([name, no], i) => (
      <li key={name}>
        {i ? <Box aria-hidden sx={{ pl: 1.5, color: '#5a8296', lineHeight: 0, py: 0.4 }}><ArrowDownward sx={{ fontSize: '1.1rem' }} /></Box> : null}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, px: 1.75, py: 1, borderRadius: '4px', bgcolor: i === stops.length - 1 ? 'secondary.main' : '#e9eff2', fontWeight: 700 }}><span>{name}</span><Box component="span" sx={{ ...mono, fontWeight: 400 }}>{no}</Box></Box>
      </li>
    ))}
  </Box>
);

const Bone = ({ w }: { w: string }) => <Box component="span" sx={{ display: 'block', width: w, height: '0.6rem', borderRadius: '3px', bgcolor: '#dce6ea' }} />;
const Letter = ({ name, place, gstin, no }: { name: string; place: string; gstin: string; no: string }) => {
  const [mark, ink] = name.endsWith('Traders') ? ['#153a4c', '#ffc24b'] : ['#ffc24b', '#153a4c'];
  return (
    <Box className="tilt" sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '2px', p: { xs: 2, sm: 2.5 }, fontSize: { xs: '0.92rem', xl: '1rem' }, boxShadow: '0 1rem 2rem -1rem rgba(14, 42, 56, 0.45)' }}>
      <Box sx={{ display: 'flex', gap: 1.5, pb: 1.75, borderBottom: `3px solid ${mark}` }}>
        <Box aria-hidden sx={{ width: '3rem', height: '3rem', flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: mark === '#153a4c' ? '4px' : '50%', bgcolor: mark, color: ink, fontWeight: 800, fontSize: '1.25rem' }}>{name.split(' ').map((w) => w[0]).join('')}</Box>
        <Box sx={{ minWidth: 0 }}><Box sx={{ fontWeight: 800, fontSize: '1.15em' }}>{name}</Box><Box sx={{ fontSize: SMALL, color: 'text.secondary' }}>{place}<br /><Box component="span" sx={mono}>GSTIN {gstin}</Box></Box></Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, fontWeight: 800 }}><span>TAX INVOICE</span><Box component="span" sx={{ ...mono, fontWeight: 400 }}>{no}</Box></Box>
      {[['58%', '18%'], ['44%', '14%']].map(([a, b]) => <Box key={a} aria-hidden sx={{ display: 'flex', justifyContent: 'space-between', py: 1.1, borderTop: line }}><Bone w={a} /><Bone w={b} /></Box>)}
      <Box sx={{ mt: 1.5, ml: 'auto', width: '11.5rem', textAlign: 'center' }}>
        <svg aria-hidden viewBox="0 0 140 40" width="100%" height="2.4rem" fill="none" stroke="#153a4c" strokeWidth="2.5" strokeLinecap="round"><path className="sign" pathLength={1} d="M8 30c10-22 18-28 20-20s-10 24-4 20 14-20 20-18-4 16 4 14 10-14 18-12-2 14 8 10 12-10 20-8 14 6 38-6" /></svg>
        <Box sx={{ borderTop: '1px solid #14242d', pt: 0.5, fontSize: SMALL, whiteSpace: 'nowrap' }}>Authorised signatory</Box>
      </Box>
    </Box>
  );
};

/** What a customer gets when someone photographs the bill on the counter. */
const Photo = ({ name }: { name: string }) => (
  <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', background: 'linear-gradient(115deg, #7b6a55, #4d4136 70%)', height: '19rem' }}>
    <Box aria-hidden sx={{ position: 'absolute', inset: '2.4rem -1.5rem -4rem 1.5rem', transform: 'rotate(-7deg) skewX(4deg)', filter: 'blur(2.2px) brightness(0.8) sepia(0.25)' }}><Letter name="Sample Traders" place="Salem, Tamil Nadu 636001" gstin="33AAAFS0000S1ZG" no="ST-0042" /></Box>
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 78% 22%, rgba(255,255,255,0.55), transparent 26%), linear-gradient(200deg, transparent 45%, rgba(0,0,0,0.55))' }} />
    <Box sx={{ position: 'absolute', left: 12, bottom: 12, bgcolor: '#fff', color: 'text.primary', borderRadius: '4px', px: 1.25, py: 0.5, fontSize: SMALL, ...mono }}>{name}</Box>
  </Box>
);

const Form = ({ fields, typed }: { fields: Sum[]; typed: number }) => (
  <Box component="dl" className="seq" sx={{ m: 0, p: 2.5, display: 'grid', gap: 1.1 }}>
    {fields.map(([name, value], i) => {
      const own = i < typed;
      return (
        <Box key={name} sx={{ position: 'relative', border: '1px solid', borderColor: own ? 'primary.main' : '#b9cbd4', borderRadius: '4px', px: 1.5, py: 0.8, ...(own ? {} : { bgcolor: '#f2f5f7' }) }}>
          <Box component="dt" sx={{ fontSize: SMALL, color: 'text.secondary' }}>{name}</Box>
          <Box component="dd" sx={{ m: 0, fontWeight: 700, overflowWrap: 'anywhere', ...(/^[\d•A-Z/ ]+$/.test(value) ? { ...mono, letterSpacing: '0.02em' } : {}) }}>{value}</Box>
          {!own ? <Box aria-hidden sx={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: 'success.main', fontWeight: 800 }}>✓</Box> : null}
        </Box>
      );
    })}
  </Box>
);

const Ticks = ({ items, yes, no }: { items: [string, boolean][]; yes: string; no: string }) => (
  <Box sx={{ py: 0.5 }}>
    {items.map(([name, on]) => (
      <Box component="label" key={name} sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 1.1, borderTop: line, '&:first-of-type': { borderTop: 0 }, '& .is': { display: 'none' }, '&:has(:checked) .is': { display: 'inline' }, '&:has(:checked) .not': { display: 'none' }, '&:not(:has(:checked)) .what': { color: '#5a6870', textDecoration: 'line-through' }, '&:has(:focus-visible)': { outline: '3px solid #ffc24b', outlineOffset: '-3px', boxShadow: 'inset 0 0 0 5px #153a4c' } }}>
        <input className="tick" type="checkbox" defaultChecked={on} /><span aria-hidden>✓</span>
        <Box component="span" className="what" sx={{ flex: 1, minWidth: 0, fontWeight: 700 }}>{name}</Box>
        <span className="is"><Chip tone="good">{yes}</Chip></span><span className="not"><Chip tone="wait">{no}</Chip></span>
      </Box>
    ))}
  </Box>
);

const PdfNote = ({ name }: { name: string }) => <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, bgcolor: '#fff', color: 'text.primary', p: 1.25, mb: 1, borderRadius: '4px' }}><PictureAsPdf aria-hidden sx={{ color: 'error.main' }} /><Box sx={{ fontWeight: 700, overflowWrap: 'anywhere' }}>{name}</Box></Box>;
export const Chat = ({ says }: { says: Say[] }) => (
  <Box className="seq seq--chat" sx={{ p: { xs: 2, sm: 2.5 }, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
    {says.map((x, i) => {
      if ('me' in x) return <Bubble key={i} mine>{x.pdf ? <PdfNote name={x.pdf} /> : null}{x.me}</Bubble>;
      if ('they' in x) return <Bubble key={i} wide={!!x.rows}>{x.they}{x.rows ? <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, fontVariantNumeric: 'tabular-nums', '& > li': { display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.6, borderTop: '1px solid #c9d6dc' } }}>{x.rows.map(([k, v]) => <li key={k}><span>{k}</span><Box component="b" sx={{ whiteSpace: 'nowrap' }}>{v}</Box></li>)}</Box> : null}</Bubble>;
      const stopped = x.done.startsWith('Cancel');
      return (
        <Box key={i} sx={{ border: '2px solid', borderColor: stopped ? '#b9cbd4' : 'secondary.main', borderRadius: '6px', p: 1.75 }}>
          <Box sx={{ fontWeight: 700 }}>{x.card}</Box><Box sx={{ color: 'text.secondary' }}>{x.text}</Box>
          <Box sx={{ mt: 1.25, display: 'flex', gap: 1, alignItems: 'center', fontWeight: 700, color: stopped ? '#4a5a63' : 'success.main' }}><span aria-hidden>{stopped ? '✕' : '✓'}</span>{x.done}</Box>
        </Box>
      );
    })}
  </Box>
);

const Sheet = ({ cells: [head, ...rows] }: { cells: string[][] }) => (
  <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', ...mono, fontSize: { xs: SMALL, sm: '0.92rem' }, '& th, & td': { textAlign: 'right', px: { xs: 1, sm: 1.5 }, py: 1, border: '1px solid #cfd8dc', whiteSpace: 'nowrap' }, '& th': { bgcolor: '#e9eff2' }, '& :is(th, td):nth-of-type(-n + 2)': { textAlign: 'left' } }}>
    <thead><tr>{head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody className="seq">{rows.map((r) => <tr key={r[1]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
  </Box>
);

/** What AI Copilot says back. */
export const Reply = ({ say, rows, bars, cols }: Answer) => (
  <>
    <Box component="p" sx={{ m: 0 }}>{say}</Box>
    {rows ? <Box component="ul" className="seq" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, fontVariantNumeric: 'tabular-nums', '& > li': { display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.75, borderTop: '1px solid #c9d6dc' } }}>{rows.map(([k, v]) => <li key={k}><span>{k}</span><Box component="b" sx={{ whiteSpace: 'nowrap' }}>{v}</Box></li>)}</Box> : null}
    {bars ? <Box sx={{ mt: 0.75 }}><Bars of={bars} flat /></Box> : null}
    {cols ? <Box sx={{ mt: 0.5 }}><Columns of={cols} flat /></Box> : null}
  </>
);

const screen = (title: string, body: ReactNode, total?: Sum) => <Screen title={title}>{body}<Foot total={total} /></Screen>;
export const Picture = ({ shot }: { shot: Shot }) => {
  if ('screen' in shot) return screen(shot.screen, <Rows rows={shot.lines.map(toRow)} />, shot.total);
  if ('paper' in shot) return <Paper title={shot.paper} no={shot.no} rows={shot.rows} total={shot.total} />;
  if ('bars' in shot) return screen(shot.bars, <Bars of={shot.of} />, shot.total);
  if ('cols' in shot) return screen(shot.cols, <Columns of={shot.of} />, shot.total);
  if ('split' in shot) return screen(shot.split, <Split parts={shot.parts} />, shot.total);
  if ('road' in shot) return screen(shot.road, <Road stops={shot.stops} />);
  if ('letter' in shot) return <Letter name={shot.letter} place={shot.place} gstin={shot.gstin} no={shot.no} />;
  if ('photo' in shot) return <Photo name={shot.photo} />;
  if ('form' in shot) return screen(shot.form, <Form fields={shot.fields} typed={shot.typed} />);
  if ('ticks' in shot) return screen(shot.ticks, <Ticks items={shot.items} yes={shot.yes} no={shot.no} />);
  if ('chat' in shot) return screen(shot.chat, <Chat says={shot.says} />);
  return screen(shot.sheet, <Sheet cells={shot.cells} />);
};

/** Draws one sample, with all its answers when it has a question. */
export const picturesOf = (proof: Proof): ShownProps => ('ask' in proof
  ? { ask: proof.ask, shots: Object.entries(proof.of).map(([name, shot]) => ({ name, picture: <Picture shot={shot} /> })) }
  : { shots: [{ name: '', picture: <Picture shot={proof} /> }] });
/** Puts the pictures next to the points they belong to. */
export const withPictures = (points: { title: string; text: string }[], proofs: Proof[]): ProofItem[] => points.map((p, i) => ({ ...p, ...picturesOf(proofs[i]) }));
