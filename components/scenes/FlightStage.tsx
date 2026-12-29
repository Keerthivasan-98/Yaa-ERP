'use client';
import Container from '@mui/material/Container';
import { type ReactNode, useRef } from 'react';
import { useScene } from '@/hooks/useScene';
import s from './Flight.module.css';

/** Must match the media queries in Flight.module.css: wide screens, or upright phones and tablets. */
const MOVES = '(prefers-reduced-motion: no-preference) and (scripting: enabled)';

const SCENE = `${MOVES} and (min-width: 900px) and (min-height: 600px), ${MOVES} and (min-width: 340px) and (max-width: 899.95px) and (min-height: 500px) and (orientation: portrait)`;

/** One slip takes one unit of scrolling. The bird is in the air for this share of it, then it waits while the slip rolls out. */
const AIR = 0.62;

const STOPS = 6;

/** The last 0.45 is for the stamp. */
const LENGTH = STOPS + 0.45;

const DOTS = 9;

/** No two flights are equally high. */
const HEIGHTS = [0.5, 1, 0.78, 1.12, 0.85, 1.05];

export const FlightStage = ({ children, bird, amount }: { children: ReactNode; bird: ReactNode; amount: string }) => {
  const carrier = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGSVGElement>(null);

  const root = useScene<HTMLElement>(SCENE, ({ gsap }, field) => {
    const stage = field.firstElementChild as HTMLElement;
    // GSAP draws one last frame when the visitor leaves the page. React has emptied the refs by then, so keep the elements.
    const [flyer, dots] = [carrier.current!, trail.current!];
    const slips = [...stage.querySelectorAll('li')];
    const top = () => parseFloat(getComputedStyle(stage).top);
    /** Flight k goes from spots[k] to spots[k + 1]. The first one starts outside the screen. */
    let spots: { x: number; y: number }[] = [];
    let lifts: number[] = [];

    const point = (k: number, share: number) => {
      const [a, b] = [spots[k], spots[k + 1]];
      return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share - lifts[k] * 4 * share * (1 - share) };
    };
    const measure = () => {
      const o = stage.getBoundingClientRect();
      const size = flyer.firstElementChild!.getBoundingClientRect().width || 1;
      const boxes = slips.map((li) => li.getBoundingClientRect());
      const oneRow = boxes.at(-1)!.top - boxes[0].top < 4;
      // In one row the bird sits on the edge of a slip. With rows below each other it lands inside the corner, so it does not cover the slip above.
      const landings = boxes.map((r) => ({
        x: r.left - o.left + r.width * (oneRow ? 0.72 : 0.82),
        y: r.top - o.top + (oneRow ? 0 : size * 0.62),
      }));
      const words = stage.querySelector('h2')!.parentElement!.getBoundingClientRect().bottom - o.top;
      spots = [{ x: -size, y: landings[0].y - size * 0.6 }, ...landings];
      // The further it goes, the higher the bird flies. A tall sky takes it higher, but it stays under the heading.
      const room = oneRow ? landings[0].y - words - size : size * 0.6;
      lifts = HEIGHTS.map(
        (h, k) =>
          Math.max(
            size * 0.12,
            Math.min(Math.max(Math.abs(spots[k + 1].x - spots[k].x) * 0.55, oneRow ? room * 0.7 : 0), room),
          ) * h,
      );
      [...dots.children].forEach((dot, n) => {
        const { x, y } = point(Math.floor(n / DOTS), ((n % DOTS) + 0.5) / DOTS);
        dot.setAttribute('cx', x.toFixed(1));
        dot.setAttribute('cy', (y - size * 0.35).toFixed(1));
      });
    };
    const show = (at: number) => {
      const k = Math.min(Math.floor(at), STOPS - 1);
      const time = Math.min((at - k) / AIR, 1);
      const share = (1 - Math.cos(Math.PI * time)) / 2;
      const { x, y } = point(k, share);
      const [a, b] = [spots[k], spots[k + 1]];
      const slope = (Math.atan2(b.y - a.y - lifts[k] * 4 * (1 - 2 * share), Math.abs(b.x - a.x) || 1) * 180) / Math.PI;
      const high = Math.sin(Math.PI * time);
      const style = flyer.style;
      style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      style.setProperty('--side', b.x < a.x ? '-1' : '1');
      style.setProperty('--turn', `${(high * (12 + slope * 0.5)).toFixed(1)}deg`);
      style.setProperty('--beat', ((1 - Math.cos(2 * Math.PI * 3 * time)) / 2).toFixed(3));
      // The amount hangs under the bird in the air, and drops into the slip after landing.
      style.setProperty(
        '--carry',
        (time < 1 ? (k ? Math.min(1, time * 9) : 1) : Math.max(0, 1 - (at - k - AIR) / 0.1)).toFixed(3),
      );
    };

    // GSAP draws the first frame at once, so the places must be known by then.
    measure();
    gsap.fromTo(
      field,
      { '--fly': 0 },
      {
        '--fly': LENGTH,
        ease: 'none',
        onUpdate() {
          show(this.progress() * LENGTH);
        },
        scrollTrigger: {
          trigger: field,
          start: () => `top ${top()}`,
          end: 'bottom bottom',
          scrub: 0.6,
          onRefresh: (scroll) => {
            measure();
            show((scroll.animation?.progress() ?? 0) * LENGTH);
          },
        },
      },
    );
  });

  return (
    <section ref={root} className={`later ${s.field}`} style={{ '--length': LENGTH } as object}>
      <div className={s.stage}>
        <Container className={s.inside}>{children}</Container>
        <svg ref={trail} className={s.trail} aria-hidden>
          {Array.from({ length: STOPS * DOTS }, (_, n) => (
            <circle
              key={n}
              r="2.5"
              style={
                {
                  '--at': (
                    Math.floor(n / DOTS) +
                    (AIR * Math.acos(1 - 2 * (((n % DOTS) + 0.5) / DOTS))) / Math.PI
                  ).toFixed(3),
                } as object
              }
            />
          ))}
        </svg>
        <div ref={carrier} className={s.carrier} aria-hidden>
          <div className={s.bird}>{bird}</div>
          <div className={s.tag}>{amount}</div>
        </div>
      </div>
    </section>
  );
};
