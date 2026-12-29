import clsx from 'clsx';
import { BirdParts } from '@/components/illustrations/Bird';
import { Reveal } from '@/components/motion/Reveal';
import { Heading } from '@/components/ui/Heading';
import { FLOW } from '@/content/pages';
import { FlightStage } from './FlightStage';
import s from './Flight.module.css';

/** The same order as six paper slips. The amount never changes, because it was typed once: the logo bird brings it from slip to slip while the visitor scrolls. */
export const Flight = ({ title, text }: { title: string; text: string }) => (
  <FlightStage bird={<BirdParts />} amount="₹12,980">
    <Heading onInk title={title} text={text} />
    <Reveal component="ol" className={s.slips}>
      {FLOW.map(([name, no, why], i) => {
        const paid = i === FLOW.length - 1;
        return (
          <li key={name} data-name={name} style={{ '--i': i } as object}>
            <div className={clsx(s.slip, 'torn', paid && s.paid)}>
              <span className={s.no}>{no}</span>
              <b className={s.name}>{name}</b>
              <span className={s.why}>{why}</span>
              <span className={s.sum}>
                <span>{paid ? 'Received' : 'Total'}</span>
                <b>₹12,980</b>
              </span>
            </div>
            {name === 'Tax invoice' ? (
              <span className={s.stamp} aria-hidden>
                Paid
              </span>
            ) : null}
          </li>
        );
      })}
    </Reveal>
  </FlightStage>
);
