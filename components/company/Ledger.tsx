import { Reveal } from '@/components/motion/Reveal';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { DOES, DOES_NOT } from '@/content/company';
import { whole } from '@/lib/text';
import s from './Ledger.module.css';

/** Both sides of the account. What it does not do gets as much room as what it does. */
export const Ledger = () => (
  <Reveal className={s.ledger}>
    <section aria-labelledby="ledger-does">
      <h3 id="ledger-does">It does</h3>
      <ul>
        {DOES.map(([does, href]) => (
          <li key={href} className="lift">
            <TextLink className="stretch" href={href} color="inherit" underline="hover">
              {whole(does)}
            </TextLink>
            <GoArrow />
          </li>
        ))}
      </ul>
      <p>In one login</p>
    </section>
    <section aria-labelledby="ledger-not">
      <h3 id="ledger-not">It doesn’t, today</h3>
      <ul>
        {DOES_NOT.map(([not, instead]) => (
          <li key={not}>
            <b>{whole(not)}</b>
            <span>{instead}</span>
          </li>
        ))}
      </ul>
      <p>Better to know now</p>
    </section>
  </Reveal>
);
