'use client';
import Link from '@mui/material/Link';
import { useEffect, useState } from 'react';
import { Sheet, type SheetRow } from '@/components/ui/Sheet';
import type { Checklist } from '@/content/resources';

/** The checklist for this hour: mornings open, evenings close, and the quiet hours are for the month or a shelf. */
const suits = (now: Date): Checklist['id'] =>
  now.getHours() < 12 ? 'opening' : now.getHours() >= 17 ? 'closing' : now.getDate() <= 7 ? 'month-end' : 'stock-count';

/** Which list suits which moment. The gold line goes by the visitor’s clock. */
export const ListForNow = ({ lists }: { lists: Pick<Checklist, 'id' | 'name' | 'moment'>[] }) => {
  const [id, setId] = useState(lists[0].id);
  useEffect(() => setId(suits(new Date())), []);
  // Plain links: the tabs below listen for a change of address.
  const open = (list: (typeof lists)[number]) => (
    <Link href={`#${list.id}`} color="inherit" sx={{ fontWeight: 700, py: 0.25 }}>
      {list.name}
    </Link>
  );
  const rows: SheetRow[] = [
    ...lists.map((l): SheetRow => [l.moment, open(l)]),
    ['For right now', open(lists.find((l) => l.id === id)!)],
  ];
  return <Sheet title="Which list, when" rows={rows} gold={rows.length - 1} />;
};
