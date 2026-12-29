import Box from '@mui/material/Box';
import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import { Panels } from '@/components/ui/Panels';
import { Sheet } from '@/components/ui/Sheet';
import { PROBLEMS } from '@/content/resources';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';

/** Six complaints on the left, a slip with three steps on the right. */
export const ProblemPicker = () => (
  <Panels beside label="What’s bothering you today?" tabs={PROBLEMS.map((p) => ({ id: p.id, name: `“${p.say}”` }))}>
    {PROBLEMS.map((p) => (
      <Sheet key={p.id} title="What to do" rows={[['To start today', '₹0']]} gold={0}>
        <Box component="ol" sx={{ ...LIST, mb: 2 }}>
          {p.steps.map((s) => (
            <Box
              component="li"
              key={s.when}
              className="lift"
              sx={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                columnGap: 2,
                alignItems: 'center',
                py: { xs: 1.75, lg: 2.25 },
                borderBottom: `1px solid ${COLOR.line}`,
                '&&:hover': { boxShadow: 'none', transform: 'none' },
              }}
            >
              <Box>
                <Box sx={{ color: COLOR.caption, fontSize: '0.92rem', fontWeight: 600 }}>{s.when}</Box>
                <TextLink
                  className="stretch"
                  href={s.href}
                  event="cta_click"
                  place="resources_picker"
                  underline="hover"
                  sx={{ fontWeight: 700, fontSize: '1.12rem' }}
                >
                  {s.name}
                </TextLink>
                <Box sx={{ mt: 0.25, color: 'text.secondary' }}>{s.text}</Box>
              </Box>
              <GoArrow sx={{ color: 'primary.main' }} />
            </Box>
          ))}
        </Box>
      </Sheet>
    ))}
  </Panels>
);
