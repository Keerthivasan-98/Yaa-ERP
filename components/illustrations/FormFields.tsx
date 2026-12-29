import Box from '@mui/material/Box';
import type { Sum } from '@/content/proofs';
import { COLOR } from '@/lib/tokens';
import { mono, SMALL } from './styles';

export const FormFields = ({ fields, typed }: { fields: Sum[]; typed: number }) => (
  <Box component="dl" className="seq" sx={{ m: 0, p: 2.5, display: 'grid', gap: 1.1 }}>
    {fields.map(([name, value], i) => {
      const own = i < typed;
      return (
        <Box
          key={name}
          sx={{
            position: 'relative',
            border: '1px solid',
            borderColor: own ? 'primary.main' : COLOR.lineStrong,
            borderRadius: '4px',
            px: 1.5,
            py: 0.8,
            ...(own ? {} : { bgcolor: COLOR.mist }),
          }}
        >
          <Box component="dt" sx={{ fontSize: SMALL, color: 'text.secondary' }}>
            {name}
          </Box>
          <Box
            component="dd"
            sx={{
              m: 0,
              fontWeight: 700,
              overflowWrap: 'anywhere',
              ...(/^[\d•A-Z/ ]+$/.test(value) ? { ...mono, letterSpacing: '0.02em' } : {}),
            }}
          >
            {value}
          </Box>
          {!own ? (
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'success.main',
                fontWeight: 800,
              }}
            >
              ✓
            </Box>
          ) : null}
        </Box>
      );
    })}
  </Box>
);
