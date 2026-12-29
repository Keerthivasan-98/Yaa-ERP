'use client';
import { useRef } from 'react';
import { track } from '@/lib/analytics';

/**
 * Counts one `tool_use` per visit, the first time someone uses something on the page. Only the name of the tool is
 * sent, never what was typed. Call the first value on every use; the second one tells whether it was used already.
 */
export const useToolUse = (tool: string) => {
  const used = useRef(false);
  const report = () => {
    if (!used.current) track('tool_use', { tool });
    used.current = true;
  };
  return [report, used] as const;
};
