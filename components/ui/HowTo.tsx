import { Reveal } from '@/components/motion/Reveal';
import type { ModuleContent } from '@/content/modules';
import { whole } from '@/lib/text';
import { Heading } from './Heading';
import s from './HowTo.module.css';

export const HowTo = ({ q, steps }: ModuleContent['howTo']) => (
  <>
    <Heading title={q} />
    <div className={s.way}>
      <Reveal
        component="ol"
        className={s.steps}
        data-long={steps.length > 4 ? '' : undefined}
        style={{ '--count': steps.length } as object}
      >
        {steps.map((step, i) => (
          <li key={step}>
            <b aria-hidden>{i + 1}</b>
            <span>{whole(step)}</span>
          </li>
        ))}
      </Reveal>
    </div>
  </>
);
