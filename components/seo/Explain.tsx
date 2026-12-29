import Box from '@mui/material/Box';
import { Reveal } from '@/components/motion/Reveal';
import { TextLink } from '@/components/ui/links';
import { EXPLAINED } from '@/content/search';
import { pageData, UPDATED, updatedLabel } from '@/lib/site';
import { title, whole } from '@/lib/text';
import { JsonLd } from './JsonLd';
import s from './Explain.module.css';

/** The question people type into a search box, answered so that it can be quoted alone, with a card that says when you need it, how to begin and where it ends. `page` adds the data of the page itself: [name, description, path]. */
export const Explain = ({ id, page }: { id: string; page?: [string, string, string] }) => {
  const x = EXPLAINED[id];
  return (
    <Box className={s.explain}>
      <div className={s.words}>
        <h2>{title(x.q)}</h2>
        <p>{whole(x.a)}</p>
        <p className={s.read}>
          <TextLink href={x.read[1]}>{x.read[0]}</TextLink>
          <span>
            Updated <time dateTime={UPDATED}>{updatedLabel}</time>
          </span>
        </p>
      </div>
      <Reveal component="dl" className={s.card}>
        {[
          ['You need it when', x.need],
          ['Start here', x.first],
          ['Know the limit', x.limit],
        ].map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{whole(text)}</dd>
          </div>
        ))}
      </Reveal>
      {page ? <JsonLd data={pageData(...page)} /> : null}
    </Box>
  );
};
