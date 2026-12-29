'use client';
import Box from '@mui/material/Box';
import { useId } from 'react';
import { BOX, INPUT, LABEL } from './fieldStyles';

/** Words instead of numbers: a name, a date, a GSTIN. */
export const TextBox = ({
  label,
  value,
  onChange,
  type = 'text',
  mono,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date';
  mono?: boolean;
  placeholder?: string;
  maxLength?: number;
  inputMode?: 'text' | 'decimal';
}) => {
  const id = useId();
  return (
    <Box>
      <Box component="label" htmlFor={id} sx={LABEL}>
        {label}
      </Box>
      <Box
        sx={{
          ...BOX,
          ...(mono ? { fontFamily: 'var(--font-mono), monospace', fontWeight: 400, textTransform: 'uppercase' } : {}),
        }}
      >
        <Box
          component="input"
          id={id}
          type={type}
          autoComplete="off"
          spellCheck={false}
          value={value}
          onFocus={(e) => {
            if (type === 'text') e.target.select();
          }}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
          sx={{ ...INPUT, letterSpacing: 'inherit', textTransform: 'inherit' }}
        />
      </Box>
    </Box>
  );
};
