'use client';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { hintFor } from '@/content/chat';
import { track } from '@/lib/analytics';
import { whole } from '@/lib/text';
import s from './ChatLauncher.module.css';

const load = () => import('./ChatPanel').then((m) => m.ChatPanel);

const ChatPanel = dynamic(load, { ssr: false });

const GREETED = 'yaa_erp_chat_greeted';

const WAIT_MS = 5000;

const GREETING_MS = 4500;

/**
 * The bird in the corner, as in the app: a round button on a phone, with “Need help?” beside it on wider screens. Pointing at it
 * opens it out with a question that fits the page, and it does so by itself once per visit. The chat is fetched when someone reaches for it.
 */
export const ChatLauncher = () => {
  const path = usePathname();
  const ask = hintFor(path);
  const [greeting, setGreeting] = useState(false);
  const [bird, setBird] = useState(false);
  const [used, setUsed] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(GREETED)) return;
    } catch {
      return; // storage blocked: it would greet on every page
    }
    let end: ReturnType<typeof setTimeout>;
    const start = setTimeout(() => {
      sessionStorage.setItem(GREETED, '1');
      setBird(true);
      setGreeting(true);
      end = setTimeout(() => setGreeting(false), GREETING_MS);
    }, WAIT_MS);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, []);

  const reach = () => {
    setBird(true);
    void load();
  };
  const show = () => {
    try {
      sessionStorage.setItem(GREETED, '1');
    } catch {
      /* storage blocked */
    }
    setGreeting(false);
    setUsed(true);
    setOpen(true);
    track('chat_open');
  };
  const close = () => {
    setOpen(false);
    // The button is hidden until this is drawn, and only then can it take the keyboard back.
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        hidden={open}
        className={`${s.launch} no-print`}
        data-open={greeting}
        aria-label="YAA Assistant, the website’s chat"
        aria-haspopup="dialog"
        onPointerEnter={reach}
        onFocus={reach}
        onClick={show}
      >
        <img src="/yaa-assistant/avatar.webp" alt="" width={120} height={120} loading="lazy" className={s.face} />
        <span aria-hidden className={s.label}>
          Need help?
        </span>
        {bird ? <img src="/yaa-assistant/hello.webp" alt="" width={400} height={400} className={s.bird} /> : null}
        <span className={s.text}>
          <strong>{greeting ? 'Hi! I’m YAA Assistant' : 'YAA Assistant'}</strong>
          <span key={ask}>{whole(`“${ask}”`)}</span>
        </span>
      </button>
      {used ? <ChatPanel open={open} path={path} hint={ask} onClose={close} /> : null}
    </>
  );
};
