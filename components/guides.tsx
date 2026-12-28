// The guides: cards for the index, and the opening of an article.
import ArrowForward from '@mui/icons-material/ArrowForward';
import clsx from 'clsx';
import { GUIDE_SHOTS, shortAnswer } from '@/content/guides';
import type { Post } from '@/content/pages';
import { firstShot } from '@/content/proofs';
import { title, whole } from '@/lib/text';
import s from './guides.module.css';
import { TextLink } from './links';
import { Shown } from './Shown';
import { Picture, picturesOf } from './shots';

/** A guide with its picture, and the short answer already on the card. `lead` is the wide one at the top. */
export const GuideCard = ({ post, lead, level = 'h2' }: { post: Post; lead?: boolean; level?: 'h2' | 'h3' }) => {
  const H = level;
  return (
    <article className={clsx('lift', s.card, lead && s.lead)}>
      <div className={s.peek} aria-hidden inert><Picture shot={firstShot(GUIDE_SHOTS[post.slug])} /></div>
      <div className={s.words}>
        <H><TextLink className="stretch" href={`/blog/${post.slug}`} color="inherit" underline="hover">{title(post.title)}</TextLink></H>
        <p>{whole(shortAnswer(post))}</p>
        <div className={s.foot}><span>Then use: {post.now[0]}</span><ArrowForward aria-hidden className="go" /></div>
      </div>
    </article>
  );
};

/** The answer first, in large type, with a sample to try beside it. */
export const ShortAnswer = ({ post }: { post: Post }) => (
  <section className={s.short} aria-labelledby="short-answer">
    <div><h2 id="short-answer">The short answer</h2><p>{whole(shortAnswer(post))}</p></div>
    <Shown {...picturesOf(GUIDE_SHOTS[post.slug])} />
  </section>
);
