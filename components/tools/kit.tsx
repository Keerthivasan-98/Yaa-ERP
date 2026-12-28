'use client';
// The pieces every free tool is made of: a dark bench with fields on it, and a paper slip with the answer.
import Check from '@mui/icons-material/Check';
import ContentCopy from '@mui/icons-material/ContentCopy';
import Box from '@mui/material/Box';
import Button, { type ButtonProps } from '@mui/material/Button';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { num, plain } from '@/lib/calc';

export type Row = [string, string];
const LABEL = { display: 'block', p: 0, mb: 0.75, fontWeight: 600 } as const;

/** Counts one `tool_use` per visit. Only the name of the tool is reported, never what was typed. */
export const Bench = ({ tool, slip, below, children }: { tool: string; slip: ReactNode; below?: ReactNode; children: ReactNode }) => {
  const used = useRef(false);
  const onChange = () => {
    if (!used.current) track('tool_use', { tool });
    used.current = true;
  };
  return (
    <Box onChange={onChange} sx={{ bgcolor: 'primary.main', color: '#fff', borderRadius: '6px', p: { xs: 2, sm: 3, xl: 4 }, display: 'grid', gridTemplateColumns: { lg: '1fr 1fr' }, '@media (min-width: 700px) and (max-width: 899.95px)': { gridTemplateColumns: '1fr 1fr' }, gap: { xs: 3, xl: 4 }, alignItems: 'start', '& > *': { minWidth: 0 } }}>
      <Box sx={{ display: 'grid', gap: 2.5, '& > *': { minWidth: 0 } }}>{children}</Box>
      {slip}
      {below ? <Box sx={{ gridColumn: '1 / -1' }}>{below}</Box> : null}
    </Box>
  );
};

const BOX = { display: 'flex', alignItems: 'center', gap: 0.75, bgcolor: '#fff', color: 'text.primary', borderRadius: '4px', px: 1.5, height: '3.1rem', fontSize: '1.2rem', fontWeight: 700, '&:focus-within': { outline: '3px solid #ffc24b', outlineOffset: '2px' } } as const;
const INPUT = { flex: 1, width: '100%', minWidth: 0, height: '100%', p: 0, border: 0, outline: 0, bgcolor: 'transparent', font: 'inherit', color: 'inherit', '&::placeholder': { color: '#6d7b83', fontWeight: 400 } } as const;

type FieldProps = { label: string; value: string; onChange: (value: string) => void; before?: string; after?: string; hint?: string; placeholder?: string };
/** A number. Tapping it selects the old value, so the visitor can type straight over the example. */
export const Field = ({ label, value, onChange, before, after, hint, placeholder }: FieldProps) => {
  const id = useId();
  return (
    <Box>
      <Box component="label" htmlFor={id} sx={LABEL}>{label}</Box>
      <Box sx={BOX}>
        {before ? <span aria-hidden>{before}</span> : null}
        <Box component="input" id={id} type="text" inputMode="decimal" autoComplete="off" maxLength={13} placeholder={placeholder} value={value} aria-describedby={hint ? `${id}-hint` : undefined} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value)} onBlur={() => { if (num(value)) onChange(plain(num(value))); }} sx={INPUT} />
        {after ? <Box component="span" aria-hidden sx={{ color: 'text.secondary', fontSize: '1rem', fontWeight: 600, whiteSpace: 'nowrap' }}>{after}</Box> : null}
      </Box>
      {hint ? <Box id={`${id}-hint`} sx={{ mt: 0.75, fontSize: '0.88rem', color: '#b7c9d2' }}>{hint}</Box> : null}
    </Box>
  );
};

/** Words instead of numbers: a name, a date, a GSTIN. */
export const TextBox = ({ label, value, onChange, type = 'text', mono, ...rest }: { label: string; value: string; onChange: (value: string) => void; type?: 'text' | 'date'; mono?: boolean; placeholder?: string; maxLength?: number; inputMode?: 'text' | 'decimal' }) => {
  const id = useId();
  return (
    <Box>
      <Box component="label" htmlFor={id} sx={LABEL}>{label}</Box>
      <Box sx={{ ...BOX, ...(mono ? { fontFamily: 'var(--font-mono), monospace', fontWeight: 400, textTransform: 'uppercase' } : {}) }}>
        <Box component="input" id={id} type={type} autoComplete="off" spellCheck={false} value={value} onFocus={(e) => { if (type === 'text') e.target.select(); }} onChange={(e) => onChange(e.target.value)} {...rest} sx={{ ...INPUT, letterSpacing: 'inherit', textTransform: 'inherit' }} />
      </Box>
    </Box>
  );
};

/** A choice between two or more answers, as one row of buttons. */
export const Pick = <T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (value: T) => void }) => {
  const name = useId();
  return (
    <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
      <Box component="legend" sx={LABEL}>{label}</Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${options.length}, minmax(0, auto))`, gap: '3px', p: '3px', borderRadius: '6px', bgcolor: 'primary.dark' }}>
        {options.map(([id, text]) => (
          <Box key={id} component="label" sx={{ position: 'relative', display: 'block' }}>
            <input className="pick" type="radio" name={name} checked={id === value} onChange={() => onChange(id)} /><span>{text}</span>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

/** The answer, on paper. The line in gold is read out when it changes. */
export const Slip = ({ title, rows, total, words, children }: { title: string; rows: Row[]; total: Row; words?: string; children?: ReactNode }) => (
  <Box sx={{ filter: 'drop-shadow(0 1rem 1.25rem rgba(6, 22, 31, 0.45))' }}>
    <Box className="torn" sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '2px', px: { xs: 2, sm: 2.5 }, pt: 2, pb: 3.5 }}>
      <Box sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'primary.main', pb: 1.25, borderBottom: '2.5px solid #153a4c' }}>{title}</Box>
      <Box component="dl" sx={{ m: 0, fontVariantNumeric: 'tabular-nums' }}>
        {rows.map(([k, v]) => (
          <Box key={k} sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 2, py: 1, borderBottom: '1px solid #dddddd' }}><Box component="dt" sx={{ color: 'text.secondary' }}>{k}</Box><Box component="dd" sx={{ m: 0, ml: 'auto', fontWeight: 700, textAlign: 'right' }}>{v}</Box></Box>
        ))}
      </Box>
      <Box component="output" sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', columnGap: 2, mt: 1.5, px: 1.5, py: 1.1, bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}><span>{total[0]}</span><Box component="span" sx={{ ml: 'auto', fontSize: '1.35rem', lineHeight: 1.25, textAlign: 'right', overflowWrap: 'anywhere' }}>{total[1]}</Box></Box>
      {words ? <Box sx={{ mt: 1.25, fontSize: '0.92rem', color: 'text.secondary' }}>{words}</Box> : null}
      {children ? <Box sx={{ mt: 2 }}>{children}</Box> : null}
    </Box>
  </Box>
);

/** Copies `text` and says so. Browsers block copying on pages without https, so it has an answer for that too. */
export const CopyButton = ({ text, label = 'Copy', onCopied, ...rest }: { text: string; label?: string; onCopied?: () => void } & ButtonProps) => {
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
  return <Button variant="outlined" onClick={copy} startIcon={state === 'done' ? <Check /> : <ContentCopy />} aria-live="polite" {...rest}>{state === 'done' ? 'Copied' : state === 'failed' ? 'Select and copy it' : label}</Button>;
};

/** Slip rows as plain text, for the copy button. */
export const asText = (...rows: Row[]) => rows.map(([k, v]) => `${k}: ${v}`).join('\n');
