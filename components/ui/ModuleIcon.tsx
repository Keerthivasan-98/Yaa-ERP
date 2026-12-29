import { ViewTransition } from 'react';
import { SlugIcon } from './SlugIcon';

/** The icon of a module. It travels from the card that was clicked to the top of the page that opens. */
export const ModuleIcon = ({ slug, size }: { slug: string; size?: string }) => (
  <ViewTransition name={`icon-${slug}`} share="travel" default="none">
    <SlugIcon slug={slug} size={size} />
  </ViewTransition>
);
