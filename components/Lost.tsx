'use client';
import dynamic from 'next/dynamic';

/** The look-up box of the “page not found” page. Next.js sends that page along with every other page, so the box and its long list are only fetched when somebody really is lost. */
export const Lost = dynamic(() => import('./LostFinder').then((m) => m.LostFinder));
