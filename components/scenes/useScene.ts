'use client';
// Scenes that follow the scroll bar. GSAP is fetched only on pages that have a scene, and only when the visitor comes near it.
import { useEffect, useRef } from 'react';

const fetchKit = async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
};
export type Kit = Awaited<ReturnType<typeof fetchKit>>;
let kit: Promise<Kit> | undefined;

/**
 * Plays a scene on the element that gets the returned ref, while the screen matches `query`. The styles of the scene must use the same query:
 * they reserve the room from the first paint, so nothing jumps when the script arrives. Phones and visitors who want less motion download nothing.
 */
export const useScene = <T extends HTMLElement>(query: string, play: (kit: Kit, root: T) => void | (() => void)) => {
  const ref = useRef<T>(null);
  const latest = useRef(play);
  useEffect(() => { latest.current = play; });
  useEffect(() => {
    const root = ref.current!;
    const fits = window.matchMedia(query);
    let scene: gsap.MatchMedia | undefined;
    let gone = false;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      (kit ??= fetchKit()).then((k) => {
        if (gone) return;
        scene = k.gsap.matchMedia();
        scene.add(query, () => latest.current(k, root));
      });
    }, { rootMargin: '150% 0px' });
    const watch = () => { if (fits.matches && !scene) near.observe(root); };
    watch();
    fits.addEventListener('change', watch);
    return () => { gone = true; near.disconnect(); fits.removeEventListener('change', watch); scene?.revert(); };
  }, [query]);
  return ref;
};
