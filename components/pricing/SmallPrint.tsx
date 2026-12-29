import { Reveal } from '@/components/motion/Reveal';
import { CopyButton } from '@/components/ui/CopyButton';
import { SMALL_PRINT } from '@/content/company';
import s from './SmallPrint.module.css';

/** An ordinary quotation with a marker pen through it. The question that a line leaves open stands beside the line. */
export const SmallPrint = () => (
  <figure className={s.quote}>
    <div className={s.head}>
      <b>Quotation</b>
      <span>Any Software Company</span>
    </div>
    <Reveal component="ol">
      {SMALL_PRINT.map(({ line, value, ask, why }) => (
        <li key={line}>
          <div className={s.line}>
            <mark>{line}</mark>
            <span>{value}</span>
          </div>
          <div className={s.note}>
            <b>{ask}</b>
            {why}
          </div>
        </li>
      ))}
    </Reveal>
    <figcaption>
      <span>An example. It isn’t from a real company.</span>
      <CopyButton
        variant="contained"
        text={`Before we decide, please answer these in writing:\n${SMALL_PRINT.map((x, i) => `${i + 1}. ${x.ask}`).join('\n')}`}
        label="Copy the five questions"
      />
    </figcaption>
  </figure>
);
