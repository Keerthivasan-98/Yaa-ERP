'use client';
import ArrowDownward from '@mui/icons-material/ArrowDownward';
import Container from '@mui/material/Container';
import clsx from 'clsx';
import Image from 'next/image';
import { type FocusEvent, type ReactNode, useEffect, useState } from 'react';
import { useScene } from '@/hooks/useScene';
import { COLOR } from '@/lib/tokens';
import s from './ShopDay.module.css';

/** Must match the media queries in ShopDay.module.css: wide screens, or upright phones and tablets. */
const MOVES = '(prefers-reduced-motion: no-preference) and (scripting: enabled)';

const WIDE = `${MOVES} and (min-width: 900px) and (min-height: 560px)`;
const SMALL = `${MOVES} and (min-width: 340px) and (max-width: 899.95px) and (min-height: 500px) and (orientation: portrait)`;
const SCENE = `${WIDE}, ${SMALL}`;

/** Scrolling before the first moment, in moments, while the shop stands still: the shutter waits with its sign, then goes up. Only small screens have it (`--opening` in the stylesheet). */
const opening = (day: HTMLElement) => parseFloat(getComputedStyle(day).getPropertyValue('--opening')) || 0;

/** The part of the opening in which the shutter only waits. */
const WAIT = 0.35;

/** Scrolling after the last moment, in moments: time for the shutter to come down. */
const CLOSING = 0.7;

/** Goods on the shelves: width and height in rem, a colour, and whether they sell out by the afternoon. */
const GOODS: [number, number, string, boolean?][][] = [
  [
    [1.5, 3, COLOR.gold],
    [1.5, 3, COLOR.gold],
    [2.2, 2.2, COLOR.sky],
    [1.1, 3.4, '#fff'],
    [1.1, 3.4, '#fff'],
    [2.6, 2.6, COLOR.inkRaised],
    [1.6, 2, COLOR.gold],
    [1.6, 2, COLOR.gold],
    [1.2, 3.2, COLOR.sky],
    [1.2, 3.2, COLOR.sky],
    [2.4, 2.8, '#fff'],
  ],
  [
    [2.4, 2.6, COLOR.inkRaised],
    [1.2, 3.2, '#fff', true],
    [1.2, 3.2, '#fff', true],
    [1.2, 3.2, '#fff', true],
    [1.8, 2.4, COLOR.gold],
    [1.8, 2.4, COLOR.gold],
    [1.4, 3, COLOR.sky, true],
    [1.4, 3, COLOR.sky, true],
    [1.4, 3, COLOR.sky, true],
    [2.6, 2.2, COLOR.inkRaised],
    [1.4, 3, COLOR.gold],
  ],
];

export const DayStage = ({
  times,
  pictures,
  children,
}: {
  times: string[];
  pictures: ReactNode[];
  children: ReactNode;
}) => {
  // `last` is the picture that is just leaving.
  const [{ now, last }, setMoment] = useState({ now: 0, last: -1 });
  const go = (next: number) => setMoment((m) => (m.now === next ? m : { now: next, last: m.now }));
  const length = times.length + CLOSING;

  const root = useScene<HTMLElement>(SCENE, ({ gsap }, day) => {
    const top = () => parseFloat(getComputedStyle(day.firstElementChild!).top);
    const play = () => {
      const before = opening(day);
      if (!before)
        gsap.fromTo(
          day,
          { '--shut': 1 },
          {
            '--shut': 0,
            ease: 'power1.inOut',
            scrollTrigger: { trigger: day, start: 'top 60%', end: () => `top ${top()}`, scrub: 0.5 },
          },
        );
      const scenes = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: day,
          start: () => `top ${top()}`,
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (scroll) => {
            const at = Math.floor(scroll.progress * (before + length) - before);
            go(Math.max(0, Math.min(at, times.length - 1)));
          },
        },
      });
      if (before)
        scenes.fromTo(
          day,
          { '--shut': 1 },
          { '--shut': 0, duration: before * (1 - WAIT), ease: 'power1.inOut' },
          before * WAIT,
        );
      scenes
        .fromTo(day, { '--day': 0 }, { '--day': 1, duration: times.length }, before)
        .fromTo(
          day,
          { '--shut': 0 },
          { '--shut': 1, duration: CLOSING * 0.7, ease: 'power1.in', immediateRender: false },
          before + times.length,
        )
        .to({}, { duration: CLOSING * 0.3 });
    };
    // A tablet that is turned goes from one kind to the other.
    const kinds = gsap.matchMedia();
    kinds.add(WIDE, play);
    kinds.add(SMALL, play);
    return () => kinds.revert();
  });

  /** Scrolls to the middle of a moment. */
  const jump = (i: number) => {
    const day = root.current!;
    const stage = day.firstElementChild!;
    const before = opening(day);
    const start = day.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
    window.scrollTo({
      top: start + ((day.offsetHeight - stage.clientHeight) * (before + i + 0.5)) / (before + length),
    });
  };
  /** With the Tab key a visitor reaches the links of moments that are not showing. Go there. */
  const onFocus = (e: FocusEvent) => {
    if (!window.matchMedia(SCENE).matches) return;
    const card = (e.target as HTMLElement).closest('li');
    const i = card ? [...card.parentElement!.children].indexOf(card) : now;
    if (i !== now) jump(i);
  };

  useEffect(() => {
    if (last < 0) return;
    const leave = setTimeout(() => setMoment((m) => ({ ...m, last: -1 })), 300);
    return () => clearTimeout(leave);
  }, [last, now]);

  return (
    <section ref={root} className={s.day} data-now={now} style={{ '--now': now, '--steps': length } as object}>
      <div className={s.stage}>
        <div className={s.sky} aria-hidden>
          <i className={s.stars} />
          <i className={s.sun} />
          <i className={s.moon} />
          <i className={s.town} />
        </div>
        <Container className={s.inside}>
          <div className={s.story} onFocus={onFocus}>
            {children}
          </div>
          <div className={s.shop} aria-hidden>
            <div className={s.sign}>YAA Traders</div>
            <div className={s.awning} />
            <div className={s.front}>
              {GOODS.map((shelf, i) => (
                <div key={i} className={s.shelf}>
                  {shelf.map(([w, h, color, sells], k) => (
                    <i
                      key={k}
                      className={sells ? s.sells : undefined}
                      style={{ width: `${w}rem`, height: `${h}rem`, background: color, '--k': k } as object}
                    />
                  ))}
                </div>
              ))}
              <div className={s.counter} />
              {last >= 0 ? (
                <div key={`out-${last}`} className={clsx(s.picture, s.leaving)}>
                  {pictures[last]}
                </div>
              ) : null}
              <div key={now} className={s.picture}>
                {pictures[now]}
              </div>
              <div className={s.shutter}>
                <div className={s.plate}>
                  <Image src="/logo-full.png" alt="" width={720} height={187} />
                  <p>
                    {now ? (
                      'Closed for today'
                    ) : (
                      <>
                        Scroll to open the shop
                        <ArrowDownward />
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <nav className={s.times} aria-label="Times of the day">
            {times.map((time, i) => (
              <button key={time} type="button" aria-current={i === now ? 'step' : undefined} onClick={() => jump(i)}>
                {time}
              </button>
            ))}
          </nav>
        </Container>
      </div>
    </section>
  );
};
