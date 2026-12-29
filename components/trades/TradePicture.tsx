// The picture at the top of each trade’s page. Every one of them shows what the heading says.
import type { ReactNode } from 'react';
import { ClientYear } from './ClientYear';
import { GoodsOut } from './GoodsOut';
import { SellOne } from './SellOne';
import { StripDates } from './StripDates';
import frame from './frame.module.css';

const PICTURES: Record<string, ReactNode> = {
  retail: <SellOne />,
  'wholesale-distribution': <GoodsOut />,
  pharmacy: <StripDates />,
  'agencies-services': <ClientYear />,
};

export const TradePicture = ({ trade }: { trade: string }) => (
  <figure className={frame.figure}>
    {PICTURES[trade]}
    <figcaption>Try it. The names and amounts are made up.</figcaption>
  </figure>
);
