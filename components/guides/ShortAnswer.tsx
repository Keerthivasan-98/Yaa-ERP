import { picturesOf } from '@/components/illustrations/Picture';
import { Shown } from '@/components/ui/Shown';
import { GUIDE_SHOTS, shortAnswer } from '@/content/guides';
import type { Post } from '@/content/pages';
import { whole } from '@/lib/text';
import s from './ShortAnswer.module.css';

/** The answer first, in large type, with a sample to try beside it. */
export const ShortAnswer = ({ post }: { post: Post }) => (
  <section className={s.short} aria-labelledby="short-answer">
    <div>
      <h2 id="short-answer">The short answer</h2>
      <p>{whole(shortAnswer(post))}</p>
    </div>
    <Shown {...picturesOf(GUIDE_SHOTS[post.slug])} />
  </section>
);
