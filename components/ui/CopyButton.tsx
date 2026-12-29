'use client';
import Check from '@mui/icons-material/Check';
import ContentCopy from '@mui/icons-material/ContentCopy';
import Button, { type ButtonProps } from '@mui/material/Button';
import { useEffect, useState } from 'react';

/** Copies `text` and says so. Browsers block copying on pages without https, so it has an answer for that too. */
export const CopyButton = ({
  text,
  label = 'Copy',
  onCopied,
  ...rest
}: { text: string; label?: string; onCopied?: () => void } & ButtonProps) => {
  const [state, setState] = useState<'ready' | 'done' | 'failed'>('ready');
  useEffect(() => {
    if (state === 'ready') return;
    const back = setTimeout(() => setState('ready'), 2500);
    return () => clearTimeout(back);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
      onCopied?.();
    } catch {
      setState('failed');
    }
  };
  return (
    <Button
      variant="outlined"
      onClick={copy}
      startIcon={state === 'done' ? <Check /> : <ContentCopy />}
      aria-live="polite"
      {...rest}
    >
      {state === 'done' ? 'Copied' : state === 'failed' ? 'Select and copy it' : label}
    </Button>
  );
};
