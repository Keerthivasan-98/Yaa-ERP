import type { ReactNode } from 'react';
import type { ProofItem } from '@/components/modules/Proofs';
import type { ShownProps } from '@/components/ui/Shown';
import type { Proof, Shot, Sum } from '@/content/proofs';
import { BarChart } from './BarChart';
import { BlurredPhoto } from './BlurredPhoto';
import { Chat } from './Chat';
import { ColumnChart } from './ColumnChart';
import { FormFields } from './FormFields';
import { Letterhead } from './Letterhead';
import { Paper } from './Paper';
import { PaperTrail } from './PaperTrail';
import { PaymentSplit } from './PaymentSplit';
import { Rows } from './Rows';
import { Screen } from './Screen';
import { Spreadsheet } from './Spreadsheet';
import { TickList } from './TickList';
import { Total } from './Total';

const screen = (title: string, body: ReactNode, total?: Sum) => (
  <Screen title={title}>
    {body}
    {total ? <Total name={total[0]} value={total[1]} /> : null}
  </Screen>
);

/** Draws a picture described in content/proofs.ts or content/samples.ts. */
export const Picture = ({ shot }: { shot: Shot }) => {
  if ('screen' in shot) return screen(shot.screen, <Rows lines={shot.lines} />, shot.total);
  if ('paper' in shot) return <Paper title={shot.paper} no={shot.no} rows={shot.rows} total={shot.total} />;
  if ('bars' in shot) return screen(shot.bars, <BarChart of={shot.of} />, shot.total);
  if ('cols' in shot) return screen(shot.cols, <ColumnChart of={shot.of} />, shot.total);
  if ('split' in shot) return screen(shot.split, <PaymentSplit parts={shot.parts} />, shot.total);
  if ('road' in shot) return screen(shot.road, <PaperTrail stops={shot.stops} />);
  if ('letter' in shot) return <Letterhead name={shot.letter} place={shot.place} gstin={shot.gstin} no={shot.no} />;
  if ('photo' in shot) return <BlurredPhoto name={shot.photo} />;
  if ('form' in shot) return screen(shot.form, <FormFields fields={shot.fields} typed={shot.typed} />);
  if ('ticks' in shot) return screen(shot.ticks, <TickList items={shot.items} yes={shot.yes} no={shot.no} />);
  if ('chat' in shot) return screen(shot.chat, <Chat says={shot.says} />);
  return screen(shot.sheet, <Spreadsheet cells={shot.cells} />);
};

/** Draws one sample, with all its answers when it has a question. */
export const picturesOf = (proof: Proof): ShownProps =>
  'ask' in proof
    ? {
        ask: proof.ask,
        shots: Object.entries(proof.of).map(([name, shot]) => ({ name, picture: <Picture shot={shot} /> })),
      }
    : { shots: [{ name: '', picture: <Picture shot={proof} /> }] };

/** Puts the pictures next to the points they belong to. */
export const withPictures = (points: { title: string; text: string }[], proofs: Proof[]): ProofItem[] =>
  points.map((p, i) => ({ ...p, ...picturesOf(proofs[i]) }));
