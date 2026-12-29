import Image from 'next/image';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { TextLink } from '@/components/ui/links';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { RESOURCES } from '@/content/nav';
import { BUYING } from '@/content/resources';
import s from './ResourceTiles.module.css';

const VERDICT = { yes: s.yes, part: s.part, no: s.no };

/** A small picture of what is behind each link. By address. */
const ART: Record<string, ReactNode> = {
  '/tools': (
    <div className={s.sums3}>
      <div className={s.sum}>
        <span>1,000 + 18%</span>
        <b>1,180</b>
      </div>
      <div className={s.sum}>
        <span>500 × 14</span>
        <b>7,000</b>
      </div>
      <div className={s.sum}>
        <span>8 × (5 + 3)</span>
        <b>64</b>
      </div>
    </div>
  ),
  '/message-templates': <div className={s.bubble}>If you’ve already paid, please ignore this.</div>,
  '/checklists': (
    <ul className={s.done}>
      <li>Count the opening cash</li>
      <li>Check the change</li>
      <li>Print a test bill</li>
    </ul>
  ),
  '/gst-invoice-format': (
    <div className={s.bill}>
      <b>TAX INVOICE</b>
      {[1, 2, 3].map((n) => (
        <span key={n}>
          <em>{n}</em>
          <i />
        </span>
      ))}
    </div>
  ),
  '/blog': (
    <div className={s.ask}>
      CGST and SGST,
      <br />
      or IGST?
    </div>
  ),
  '/glossary': (
    <div className={s.word}>
      <small>H</small>
      <b>HSN code</b>
      <span>8414 on a fan</span>
    </div>
  ),
  '/faq': (
    <div className={s.say}>
      <span>Does it file my GST returns?</span>
      <b>No.</b>
    </div>
  ),
  '/trial-plan': (
    <div className={s.leaf}>
      <span>Day</span>
      <b>7</b>
    </div>
  ),
  '/buying-guide': (
    <div className={s.score}>
      {BUYING.map((b) => (
        <i key={b.id} className={VERDICT[b.ours]} />
      ))}
    </div>
  ),
  '/about': (
    <div className={s.plate}>
      <b>YAA ERP</b>
      <span>Not for GST filing</span>
    </div>
  ),
  '/contact': (
    <div className={s.post}>
      <span>
        Hello,
        <br />a question about
      </span>
      <Image src="/logo-icon.png" alt="" width={34} height={34} />
    </div>
  ),
};

/** Everything under Resources, each with a look at what is inside. The first tile is wide, which makes the rows come out even. */
export const ResourceTiles = () => (
  <Reveal component="ul" className={s.tiles}>
    {RESOURCES.flatMap((g) =>
      g.items.map((r) => (
        <li key={r.href} className="lift">
          <div aria-hidden className={s.art}>
            <span className={s.icon}>
              <SlugIcon slug={r.href.slice(1)} size="1.9rem" />
            </span>
            {ART[r.href]}
          </div>
          <div className={s.about}>
            <small>{g.name}</small>
            <h3>
              <TextLink className="stretch" href={r.href} color="inherit" underline="hover">
                {r.name}
              </TextLink>
            </h3>
            <p>{r.note}</p>
          </div>
        </li>
      )),
    )}
  </Reveal>
);
