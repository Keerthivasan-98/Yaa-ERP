import type { ReactNode } from 'react';
import { Picture } from '@/components/illustrations/Picture';
import { REPORT_GROUPS } from '@/content/modules';
import { REPORT_SHOTS } from '@/content/proofs';
import { ReportShelf } from './ReportShelf';

export const Shelf = ({ children }: { children?: ReactNode }) => (
  <ReportShelf
    binders={REPORT_GROUPS.map((g) => ({
      name: g.name,
      count: g.count,
      ask: g.ask,
      items: g.items,
      picture: <Picture shot={REPORT_SHOTS[g.name]} />,
    }))}
  >
    {children}
  </ReportShelf>
);
