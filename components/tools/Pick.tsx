'use client';
import Box from '@mui/material/Box';
import { useId } from 'react';
import { Choice } from '@/components/ui/Choice';
import { LABEL } from './fieldStyles';

/** A choice between two or more answers, as one row of buttons. */
export const Pick = <T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [T, string][];
  value: T;
  onChange: (value: T) => void;
}) => {
  const name = useId();
  return (
    <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
      <Box component="legend" sx={LABEL}>
        {label}
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${options.length}, minmax(0, auto))`,
          gap: '3px',
          p: '3px',
          borderRadius: '6px',
          bgcolor: 'primary.dark',
        }}
      >
        {options.map(([id, text]) => (
          <Choice
            key={id}
            name={name}
            checked={id === value}
            onChoose={() => onChange(id)}
            sx={{ position: 'relative', display: 'block' }}
          >
            {text}
          </Choice>
        ))}
      </Box>
    </Box>
  );
};
