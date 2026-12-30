import type { ReactNode } from 'react';
import { Picture } from '@/components/illustrations/Picture';
import { countOf, REPORT_GROUPS } from '@/content/reports';
import { REPORT_SHOTS } from '@/content/proofs';
import { ReportShelf } from './ReportShelf';

export const Shelf = ({ children }: { children?: ReactNode }) => (
  <ReportShelf
    binders={REPORT_GROUPS.map((g) => ({
      name: g.name,
      count: countOf(g),
      ask: g.ask,
      items: g.items,
      lead: g.lead,
      picture: <Picture shot={REPORT_SHOTS[g.name]} />,
    }))}
  >
    {children}
  </ReportShelf>
);
