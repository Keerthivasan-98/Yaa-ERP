'use client';
import Box from '@mui/material/Box';
import { useId } from 'react';
import { num, plain } from '@/lib/calc';
import { COLOR } from '@/lib/tokens';
import { BOX, INPUT, LABEL } from './fieldStyles';

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  before?: string;
  after?: string;
  hint?: string;
  placeholder?: string;
};

/** A number. Tapping it selects the old value, so the visitor can type straight over the example. */
export const Field = ({ label, value, onChange, before, after, hint, placeholder }: FieldProps) => {
  const id = useId();
  return (
    <Box>
      <Box component="label" htmlFor={id} sx={LABEL}>
        {label}
      </Box>
      <Box sx={BOX}>
        {before ? <span aria-hidden>{before}</span> : null}
        <Box
          component="input"
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={13}
          placeholder={placeholder}
          value={value}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (num(value)) onChange(plain(num(value)));
          }}
          sx={INPUT}
        />
        {after ? (
          <Box
            component="span"
            aria-hidden
            sx={{ color: 'text.secondary', fontSize: '1rem', fontWeight: 600, whiteSpace: 'nowrap' }}
          >
            {after}
          </Box>
        ) : null}
      </Box>
      {hint ? (
        <Box id={`${id}-hint`} sx={{ mt: 0.75, fontSize: '0.88rem', color: COLOR.inkSoft }}>
          {hint}
        </Box>
      ) : null}
    </Box>
  );
};
