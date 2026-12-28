'use client';
import Box from '@mui/material/Box';
import { useId, useRef, useState } from 'react';
import { track } from '@/lib/analytics';

const mono = { fontFamily: 'var(--font-mono), monospace' };

/** Bill number one, with the visitor’s own name on it. What they type stays on the page. */
export const YourBill = () => {
  const id = useId();
  const [name, setName] = useState('');
  const used = useRef(false);
  const type = (value: string) => {
    if (!used.current) track('tool_use', { tool: 'name-on-bill' });
    used.current = true;
    setName(value);
  };
  return (
    <div className="slot"><Box className="feed" sx={{ filter: 'drop-shadow(0 1.25rem 1.5rem rgba(6, 22, 31, 0.5))' }}>
      <Box className="torn" sx={{ bgcolor: '#fff', color: 'text.primary', px: { xs: 2, sm: 3 }, pt: { xs: 2.5, md: 5 }, pb: 4.5, '@media (min-width: 700px)': { pt: 5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}><Box component="label" htmlFor={id} sx={{ fontWeight: 600 }}>Type your shop’s name</Box><Box sx={{ ...mono, color: '#4a5a63', whiteSpace: 'nowrap' }}>Bill no. 1</Box></Box>
        <Box component="input" id={id} type="text" autoComplete="off" spellCheck={false} maxLength={40} placeholder="Your shop" value={name} onChange={(e) => type(e.target.value)} sx={{ display: 'block', width: '100%', mt: 0.5, px: 0, py: 0.75, border: 0, borderBottom: '2.5px solid #153a4c', borderRadius: 0, bgcolor: 'transparent', font: 'inherit', fontSize: { xs: '1.5rem', sm: '1.8rem' }, fontWeight: 800, letterSpacing: '-0.03em', color: 'primary.main', textOverflow: 'ellipsis', '&::placeholder': { color: '#8a979e', opacity: 1 }, '&:focus': { outline: '3px solid transparent', boxShadow: '0 3px 0 #153a4c, 0 6px 0 #ffc24b' } }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderBottom: '1px solid #dddddd', color: 'text.secondary' }}><span>Your logo, GSTIN and signature</span><span>go here too</span></Box>
        <Box role="status" sx={{ mt: 1.5, px: 1.5, py: 1.1, bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 800 }}>{name.trim() ? 'Looks right on a bill.' : 'It takes one sale to fill the rest.'}</Box>
      </Box>
    </Box></div>
  );
};
