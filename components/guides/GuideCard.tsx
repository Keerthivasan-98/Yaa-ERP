import clsx from 'clsx';
import { Picture } from '@/components/illustrations/Picture';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { GUIDE_SHOTS, shortAnswer } from '@/content/guides';
import type { Post } from '@/content/pages';
import { firstShot } from '@/content/proofs';
import { title, whole } from '@/lib/text';
import s from './GuideCard.module.css';

/** A guide with its picture, and the short answer already on the card. `lead` is the wide one at the top. */
export const GuideCard = ({ post, lead, level = 'h2' }: { post: Post; lead?: boolean; level?: 'h2' | 'h3' }) => {
  const H = level;
  return (
    <article className={clsx('lift', s.card, lead && s.lead)}>
      <div className={s.peek} aria-hidden inert>
        <Picture shot={firstShot(GUIDE_SHOTS[post.slug])} />
      </div>
      <div className={s.words}>
        <H>
          <TextLink className="stretch" href={`/blog/${post.slug}`} color="inherit" underline="hover">
            {title(post.title)}
          </TextLink>
        </H>
        <p>{whole(shortAnswer(post))}</p>
        <div className={s.foot}>
          <span>Then use: {post.now[0]}</span>
          <GoArrow />
        </div>
      </div>
    </article>
  );
};
