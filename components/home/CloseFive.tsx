import { TextLink } from '@/components/ui/links';
import { findModule, modulePath } from '@/content/modules';
import { REPLACES } from '@/content/pages';
import { CloseTabs } from './CloseTabs';

export const CloseFive = () => (
  <CloseTabs
    tools={REPLACES.map(({ slug, ...r }) => {
      const m = findModule(slug);
      return {
        ...r,
        link: (
          <TextLink href={modulePath(m)} sx={{ fontWeight: 700 }}>
            {m.name}
          </TextLink>
        ),
      };
    })}
  />
);
