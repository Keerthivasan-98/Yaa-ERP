'use client';
// Ticks on the checklists, the trial plan and the buying questions. They are kept in this browser only.
import { useSyncExternalStore } from 'react';

const PREFIX = 'yaa-ticks:';

/** What each list holds: the day it was last changed, then the ticked ids: “2026-12-24|0,3,5”. */
const lists = new Map<string, string>();

/** What “Start again” cleared. It can be taken back until something is ticked. */
const cleared = new Map<string, string[]>();

const listeners = new Set<() => void>();

const today = () => new Date().toLocaleDateString('en-CA');

const load = (list: string) => {
  if (!lists.has(list)) {
    let saved = '';
    try {
      saved = localStorage.getItem(PREFIX + list) ?? '';
    } catch {
      /* Storage is blocked: the ticks last until the page closes. */
    }
    lists.set(list, saved);
  }
  return lists.get(list)!;
};

const save = (list: string, ids: string[]) => {
  const value = ids.length ? `${today()}|${ids.join(',')}` : '';
  lists.set(list, value);
  try {
    if (value) localStorage.setItem(PREFIX + list, value);
    else localStorage.removeItem(PREFIX + list);
  } catch {
    /* As above. */
  }
  listeners.forEach((tell) => tell());
};

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => {
    listeners.delete(tell);
  };
};

/** With `daily`, yesterday’s ticks no longer count. */
export const useTicks = (list: string, daily = false) => {
  const now = () => {
    const [day, ids = ''] = load(list).split('|');
    return daily && day !== today() ? '' : ids;
  };
  const ids = useSyncExternalStore(subscribe, now, () => '')
    .split(',')
    .filter(Boolean);
  return {
    ids,
    toggle: (id: string) => {
      cleared.delete(list);
      save(list, ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
    },
    clear: () => {
      cleared.set(list, ids);
      save(list, []);
    },
    /** Only there while there is something to take back. */
    undo:
      !ids.length && cleared.has(list)
        ? () => {
            const back = cleared.get(list)!;
            cleared.delete(list);
            save(list, back);
          }
        : undefined,
  };
};
