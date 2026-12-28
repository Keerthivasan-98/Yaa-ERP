// Things that lie around a shop counter, used as blocks on the Resources pages: price tags, taped notes, a marked exercise book, carbon copies.
import ArrowForward from '@mui/icons-material/ArrowForward';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';
import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';
import { RESOURCES } from '@/content/nav';
import { BUYING } from '@/content/resources';
import { type Tool, TOOLS, toolPath } from '@/content/tools';
import { whole } from '@/lib/text';
import s from './desk.module.css';
import { SlugIcon } from './icons';
import { TextLink } from './links';
import { Num, Reveal } from './motion';

const blocks = (sum: string) => (sum.match(/[×÷+−()]|[^×÷+−()]+/g) ?? []).map((p) => p.trim()).filter(Boolean).map((p, i) => <Fragment key={i}>{i ? ' ' : ''}{/^[×÷+−()]$/.test(p) ? <i>{p}</i> : <b>{p}</b>}</Fragment>);
/** The sums behind a tool. Every number you need is a block, and every sign stands between two of them. */
export const Sums = ({ lines }: { lines: [string, string][] }) => (
  <Reveal component="dl" className={s.sums}>
    {lines.map(([name, sum]) => <div key={name}><dt>{name}</dt><dd>{sum.split(/(\(.+?\))/).map((part, i) => (part.startsWith('(') ? <span key={i}>{blocks(part)}</span> : <Fragment key={i}>{blocks(part)}</Fragment>))}</dd></div>)}
  </Reveal>
);

/** A worked example on a slip, with its title and its note on the paper. */
export const WorkedSlip = ({ title, rows, note }: Tool['example']) => (
  <Reveal className={s.worked}>
    <div className="slot"><div className="feed torn">
      <small>Worked example</small>
      <h3>{title}</h3>
      <table><tbody>{rows.map(([k, v], i) => <tr key={k} className={i === rows.length - 1 ? 'gold' : undefined} style={{ '--i': 24 } as object}><th scope="row">{k}</th><td><Num>{v}</Num></td></tr>)}</tbody></table>
      <p>{note}</p>
    </div></div>
  </Reveal>
);

/** The bill for a page that doesn’t exist. */
export const EmptyBill = () => (
  <div aria-hidden className={s.empty}>
    <div className="slot"><div className="feed torn">
      <div><b>Bill no. 404</b><span>1 of 1</span></div>
      <div><span>Page you asked for</span><b>0 pieces</b></div>
      <div className="gold" style={{ '--i': 20 } as object}><span>To pay</span><b>₹0.00</b></div>
    </div></div>
  </div>
);

/** The wrong way and the right way, on two price tags. A `fact` has no wrong side, so its tags carry no mark. */
export const PriceTags = ({ wrong, right, fact }: Pick<Tool['trap'], 'wrong' | 'right' | 'fact'>) => (
  <Reveal className={s.tags}>
    {[wrong, right].map(([label, value], i) => (
      <div key={label} className={clsx(s.tag, i && s.good, value.length < 13 && s.big)}>
        <svg aria-hidden viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M30 100C30 62 8 46 2 0" /></svg>
        <div>{fact ? null : i ? <Check aria-label="Right" className="draw" strokeWidth={3.5} /> : <X aria-label="Wrong" className="draw" strokeWidth={3.5} />}<span>{label}</span><b>{value}</b></div>
      </div>
    ))}
  </Reveal>
);

/** Three or four tips, taped to the wall by the till. */
export const TapedNotes = ({ items }: { items: { title: string; text: string }[] }) => (
  <Reveal component="ul" className={s.notes} style={{ '--count': items.length } as object}>
    {items.map((n) => <li key={n.title}><h3>{n.title}</h3><p>{n.text}</p></li>)}
  </Reveal>
);

/** What each tool catches, marked in an exercise book: the usual answer in red, the right one in green. */
export const Homework = () => (
  <Reveal component="ol" className={s.book}>
    {TOOLS.map(({ slug, name, trap }) => (
      <li key={slug} className="lift">
        <div><h3>{whole(trap.title)}</h3><TextLink className="stretch" href={toolPath(slug)}>{name}</TextLink></div>
        <p className={s.bad}><X aria-label="Wrong" className="draw" strokeWidth={3} /><span>{trap.wrong[0]}<b>{trap.wrong[1]}</b></span></p>
        <p className={s.ok}><Check aria-label="Right" className="draw" strokeWidth={3} /><span>{trap.right[0]}<b>{trap.right[1]}</b></span></p>
      </li>
    ))}
  </Reveal>
);

/** White for the buyer, pink for the road, yellow for the file, as in a carbon bill book. */
export const CarbonCopies = ({ copies }: { copies: { mark: string; who: string; when: string }[] }) => (
  <Reveal component="ul" className={s.copies}>
    {copies.map((c) => (
      <li key={c.mark}>
        <div className={s.sheet}>
          <h3>{c.mark}</h3>
          <p>{c.who}</p>
          <div aria-hidden className={s.bones}><i /><i /><i /><i /></div>
          <span>{c.when}</span>
        </div>
      </li>
    ))}
  </Reveal>
);

const VERDICT = { yes: s.yes, part: s.part, no: s.no };
/** A small picture of what is behind each link. By address. */
const ART: Record<string, ReactNode> = {
  '/tools': <div className={s.sums3}><div className={s.sum}><span>1,000 + 18%</span><b>1,180</b></div><div className={s.sum}><span>500 × 14</span><b>7,000</b></div><div className={s.sum}><span>8 × (5 + 3)</span><b>64</b></div></div>,
  '/message-templates': <div className={s.bubble}>If you’ve already paid, please ignore this.</div>,
  '/checklists': <ul className={s.done}><li>Count the opening cash</li><li>Check the change</li><li>Print a test bill</li></ul>,
  '/gst-invoice-format': <div className={s.bill}><b>TAX INVOICE</b>{[1, 2, 3].map((n) => <span key={n}><em>{n}</em><i /></span>)}</div>,
  '/blog': <div className={s.ask}>CGST and SGST,<br />or IGST?</div>,
  '/glossary': <div className={s.word}><small>H</small><b>HSN code</b><span>8414 on a fan</span></div>,
  '/faq': <div className={s.say}><span>Does it file my GST returns?</span><b>No.</b></div>,
  '/trial-plan': <div className={s.leaf}><span>Day</span><b>7</b></div>,
  '/buying-guide': <div className={s.score}>{BUYING.map((b) => <i key={b.id} className={VERDICT[b.ours]} />)}</div>,
  '/about': <div className={s.plate}><b>YAA ERP</b><span>Not for GST filing</span></div>,
  '/contact': <div className={s.post}><span>Hello,<br />a question about</span><Image src="/logo-icon.png" alt="" width={34} height={34} /></div>,
};
/** Everything under Resources, each with a look at what is inside. The first tile is wide, which makes the rows come out even. */
export const ResourceTiles = () => (
  <Reveal component="ul" className={s.tiles}>
    {RESOURCES.flatMap((g) => g.items.map((r) => (
      <li key={r.href} className="lift">
        <div aria-hidden className={s.art}><span className={s.icon}><SlugIcon slug={r.href.slice(1)} size="1.9rem" /></span>{ART[r.href]}</div>
        <div className={s.about}><small>{g.name}</small><h3><TextLink className="stretch" href={r.href} color="inherit" underline="hover">{r.name}</TextLink></h3><p>{r.note}</p></div>
      </li>
    )))}
  </Reveal>
);

/** Boards on posts, pointing onwards. `stack` puts them on one post, for a side column. */
export const Signs = ({ items, stack }: { items: { kind: string; name: string; text: string; href: string }[]; stack?: boolean }) => (
  <Reveal component="ul" className={clsx(s.signs, stack && s.stack)}>
    {items.map((i) => (
      <li key={i.href} className="lift">
        <div className={s.board}>
          <div><small>{i.kind}</small><h3><TextLink className="stretch" href={i.href} color="inherit" underline="hover">{whole(i.name)}</TextLink></h3><p>{whole(i.text)}</p></div>
          <ArrowForward aria-hidden className="go" />
        </div>
      </li>
    ))}
  </Reveal>
);
