'use client';
import { usePathname } from 'next/navigation';
import { type ReactNode, ViewTransition } from 'react';

/** Pages slide in under the header when a link is followed. The browser draws it (styles in globals.css), so it costs no extra script. */
export const PageTurn = ({ children }: { children: ReactNode }) => (
  <ViewTransition key={usePathname()} enter="page" exit="page" default="none">
    <div>{children}</div>
  </ViewTransition>
);
