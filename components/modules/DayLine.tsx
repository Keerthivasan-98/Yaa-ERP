import { MomentPicture } from '@/components/illustrations/MomentPicture';
import { SampleNote } from '@/components/ui/SampleNote';
import { MODULES, modulePath } from '@/content/modules';
import type { Moment } from '@/content/pages';
import { Timeline } from './Timeline';

/** A day (or a client’s first year) told through the modules, one stop at a time. */
export const DayLine = ({ moments }: { moments: Moment[] }) => (
  <>
    <Timeline
      stops={moments.map(({ picture, ...m }) => ({
        ...m,
        more: `See ${MODULES.find((x) => modulePath(x) === m.href)!.name}`,
        picture: <MomentPicture kind={picture} />,
      }))}
    />
    <SampleNote />
  </>
);
