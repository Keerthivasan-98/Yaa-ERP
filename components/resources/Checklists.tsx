import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { TextLink } from '@/components/ui/links';
import { Panels } from '@/components/ui/Panels';
import { Tick } from '@/components/ui/Tick';
import { CHECKLISTS } from '@/content/resources';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';
import { Progress } from './Progress';

/** Six lists, one sheet of paper at a time. Only the open sheet is printed. */
export const Checklists = () => (
  <Panels label="Checklists" tabs={CHECKLISTS.map((c) => ({ id: c.id, name: c.name }))}>
    {CHECKLISTS.map((c) => (
      <Box
        key={c.id}
        sx={{
          bgcolor: '#fff',
          border: `1px solid ${COLOR.lineCool}`,
          borderRadius: '2px',
          boxShadow: '0 1.25rem 2.5rem -1.25rem rgba(14, 42, 56, 0.35)',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: '1fr auto' },
            gap: { xs: 2, md: 6 },
            alignItems: 'center',
            px: { xs: 2, sm: 3, lg: 4 },
            pt: { xs: 2.5, lg: 3.5 },
            pb: 2,
            borderBottom: `2.5px solid ${COLOR.ink}`,
          }}
        >
          <Box>
            <Typography variant="h2" sx={{ fontSize: 'clamp(1.4rem, 1.2rem + 1vw, 2.1rem)' }}>
              {c.name}
            </Typography>
            <Box sx={{ mt: 0.5, color: 'text.secondary' }}>{c.when}</Box>
          </Box>
          <Progress list={c.id} name={c.name} total={c.steps.length} daily={c.daily} />
        </Box>
        <Box
          component="ol"
          sx={{
            ...LIST,
            display: 'grid',
            gridTemplateColumns: { md: '1fr 1fr' },
            gridTemplateRows: { md: `repeat(${Math.ceil(c.steps.length / 2)}, auto)` },
            gridAutoFlow: { md: 'column' },
            columnGap: 6,
            px: { xs: 2, sm: 3, lg: 4 },
            py: 1,
          }}
        >
          {c.steps.map((s, i) => (
            <Box component="li" key={s.do} sx={{ py: 1, borderBottom: '1px solid #e3e8eb' }}>
              <Tick list={c.id} id={String(i)} daily={c.daily}>
                <Box component="b" sx={{ display: 'block', fontSize: '1.08rem' }}>
                  {s.do}
                </Box>
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {s.why}
                </Box>
              </Tick>
            </Box>
          ))}
        </Box>
        <Box
          className="no-print"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 3,
            rowGap: 0.5,
            alignItems: 'center',
            justifyContent: 'space-between',
            bgcolor: COLOR.tint,
            px: { xs: 2, sm: 3, lg: 4 },
            py: 2,
          }}
        >
          <Box sx={{ flex: '1 1 20rem' }}>
            <b>In YAA ERP:</b> {c.app.text}
          </Box>
          <TextLink href={c.app.href} event="cta_click" place="checklist" sx={{ fontWeight: 700, py: 0.75 }}>
            {c.app.name}
          </TextLink>
        </Box>
      </Box>
    ))}
  </Panels>
);
