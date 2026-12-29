// A row of shops that grows with the business being described. Only a drawing: the numbers are always written next to it.
import clsx from 'clsx';
import { COLOR } from '@/lib/tokens';
import s from './Street.module.css';

export type Suite = 'sale' | 'client' | 'both';

const [W, H, GROUND] = [480, 240, 204];

/** How large a single building may be drawn, so that its roof stays in the picture. */
const LARGEST: Record<Suite, number> = { sale: 2.3, client: 1.8, both: 1.65 };

/** One colour for each firm. */
const FIRMS = [COLOR.gold, COLOR.sky, COLOR.steel, '#e5a52a', COLOR.inkSoft];

const PEOPLE = [COLOR.gold, '#ffffff', COLOR.sky];

/** 84 wide, drawn upwards from the ground at y = 0. Goods need a shop, clients need an office, and both get an office over the shop. */
const Building = ({ suite, colour, lit }: { suite: Suite; colour: string; lit: number }) => {
  const base = suite === 'both' ? -62 : 0;
  const top = suite === 'both' ? -108 : -96;
  return (
    <>
      {suite !== 'sale' ? (
        <>
          <path d={`M0 ${base}V${top}h84v${base - top}z`} fill={COLOR.tintStrong} />
          <path d={`M-3 ${top}v-7h90v7z`} fill={colour} />
          {(suite === 'both' ? [-96] : [-86, -60]).flatMap((y, row) =>
            [10, 34, 58].map((x, i) => (
              <path
                key={`${x}${y}`}
                d={`M${x} ${y}h16v${suite === 'both' ? 24 : 16}h-16z`}
                fill={(i + row * 2 + lit) % 3 ? COLOR.inkRaised : COLOR.gold}
              />
            )),
          )}
          {suite === 'client' ? (
            <>
              <path d="M31 0v-34h22v34z" fill={COLOR.ink} />
              <path d="M10 -32h12v12h-12zM62 -32h12v12h-12z" fill={COLOR.inkRaised} />
            </>
          ) : null}
        </>
      ) : null}
      {suite !== 'client' ? (
        <>
          <path d="M0 0v-62h84v62z" fill={COLOR.panel} />
          <path d="M8 -12v-27h42v27z" fill="#fff" />
          <path d="M12 -12v-10h9v10zM37 -12v-8h9v8z" fill={COLOR.steel} />
          <path d="M24 -12v-15h10v15z" fill={COLOR.gold} />
          <path d="M58 0v-39h18v39z" fill={COLOR.inkRaised} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${i * 14} -64h14v15a7 7 0 0 1 -14 0z`} fill={i % 2 ? '#fff' : colour} />
          ))}
        </>
      ) : null}
    </>
  );
};

/** The more there is, the further back the visitor stands. */
export const Street = ({
  suite,
  firms,
  shops,
  people,
}: {
  suite: Suite;
  firms: number;
  shops: number;
  people: number;
}) => {
  const [drawn, standing] = [Math.min(Math.max(shops, firms), 6), Math.min(people, 20)];
  const more = Math.max(shops, firms) - drawn;
  const row: { id: string; x: number; firm: number }[] = [];
  let x = 0;
  for (let firm = 0; firm < firms; firm++) {
    const own = Math.floor(drawn / firms) + (firm < drawn % firms ? 1 : 0);
    for (let i = 0; i < own; i++, x += 94) row.push({ id: `${firm}-${i}`, x, firm });
    x += 16;
  }
  /** Shops that aren’t drawn are written on a signpost at the end of the street. */
  const width = x - 26 + (more ? 78 : 0);
  const street = Math.max(width, standing * 16);
  const scale = Math.min(LARGEST[suite], (W - 36) / street);
  return (
    <svg aria-hidden className={s.drawing} viewBox={`0 0 ${W} ${H}`}>
      <path d={`M0 ${GROUND}h${W}v${H - GROUND}h-${W}z`} fill={COLOR.inkRaised} />
      <g
        className={s.zoom}
        style={{ transform: `translate(${(W - street * scale) / 2}px, ${GROUND}px) scale(${scale})` }}
      >
        <g className={s.zoom} style={{ transform: `translate(${(street - width) / 2}px, 0)` }}>
          {more ? (
            <g style={{ transform: `translate(${width - 34}px, 0)` }}>
              <path d="M-2 0v-60h4v60z" fill={COLOR.inkSoft} />
              <path d="M-32 -92h64v36h-64z" fill="#fff" />
              <text y="-66" textAnchor="middle" fontSize="26" fontWeight="800" fill={COLOR.ink}>
                +{more}
              </text>
            </g>
          ) : null}
          {row.map((b, i) => (
            <g key={b.id} className={s.zoom} style={{ transform: `translate(${b.x}px, 0)` }}>
              <g key={suite} className={s.rise}>
                <Building suite={suite} colour={FIRMS[b.firm]} lit={i} />
              </g>
            </g>
          ))}
        </g>
        {Array.from({ length: standing }, (_, i) => (
          <g
            key={i}
            className={s.zoom}
            style={{ transform: `translate(${((i + 0.5) * street) / standing}px, ${i % 2 ? 9 : 14}px)` }}
          >
            <g className={clsx(s.rise, s.person)} fill={PEOPLE[i % 3]}>
              <path d="M-6 0v-11a6 6 0 0 1 12 0v11z" />
              <circle cy="-22" r="5" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
};
