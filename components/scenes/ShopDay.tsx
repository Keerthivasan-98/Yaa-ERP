import Typography from '@mui/material/Typography';
import { MomentPicture } from '@/components/illustrations/MomentPicture';
import { Heading } from '@/components/ui/Heading';
import type { Moment } from '@/content/pages';
import { DayStage } from './DayStage';
import { Moments } from './Moments';
import s from './ShopDay.module.css';

/** One working day at a shop. Scrolling moves the clock: the shutter goes up, the day passes and the shutter comes down. On a phone the screen is the shop window. */
export const ShopDay = ({ title, text, moments }: { title: string; text: string; moments: Moment[] }) => (
  <DayStage
    times={moments.map((m) => m.time)}
    pictures={moments.map((m) => (
      <MomentPicture key={m.time} kind={m.picture} />
    ))}
  >
    <Heading title={title} text={text} />
    <Moments moments={moments} className={s.moments} />
    <Typography variant="body2" className={s.note}>
      Shown with sample data.
    </Typography>
  </DayStage>
);
