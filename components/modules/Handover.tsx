import { Reveal } from '@/components/motion/Reveal';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { LINKS } from '@/content/links';
import { findModule, type ModuleContent, modulePath } from '@/content/modules';
import s from './Handover.module.css';

/** What a part hands to the next ones, as stations on a belt. On a module page the first station is the page itself. */
export const Handover = ({ slug, here }: { slug: string; here?: ModuleContent }) => (
  <Reveal component="ul" className={s.belt} style={{ '--count': LINKS[slug].length + (here ? 1 : 0) } as object}>
    {here ? (
      <li className={s.here}>
        <SlugIcon slug={here.slug} onInk />
        <div>
          <strong>{here.name}</strong>
          <p>You’re looking at it. Here’s what it works with.</p>
        </div>
      </li>
    ) : null}
    {LINKS[slug].map(([to, why]) => {
      const m = findModule(to);
      return (
        <li key={to} className="lift">
          <ModuleIcon slug={to} />
          <div>
            <TextLink className="stretch" href={modulePath(m)} color="inherit" underline="hover">
              {m.name}
            </TextLink>
            <p>{why}</p>
          </div>
          <GoArrow sx={{ color: 'primary.main' }} />
        </li>
      );
    })}
  </Reveal>
);
