import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Reveal } from '@/components/motion/Reveal';
import { ButtonLink, TextLink } from '@/components/ui/links';
import { Panels } from '@/components/ui/Panels';
import { Tick } from '@/components/ui/Tick';
import { TRIAL } from '@/content/resources';
import { LIST } from '@/lib/styles';
import { COLOR } from '@/lib/tokens';
import { TrialScore } from './TrialScore';

/** Seven days for shops, seven for service firms. The eighth card adds up the tests that passed. */
export const TrialDays = () => (
  <Panels label="What kind of business do you run?" tabs={TRIAL.map((t) => ({ id: t.id, name: t.name }))}>
    {TRIAL.map((t) => (
      <Reveal
        key={t.id}
        component="ol"
        sx={{ ...LIST, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 2 }}
      >
        {t.days.map((d, i) => (
          <Box
            component="li"
            key={d.title}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              bgcolor: '#fff',
              border: `1px solid ${COLOR.lineCool}`,
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ p: { xs: 2.5, xl: 3 }, flex: 1 }}>
              <Box
                component="span"
                sx={{
                  display: 'inline-block',
                  bgcolor: 'secondary.main',
                  color: 'primary.main',
                  fontWeight: 800,
                  px: 1.25,
                  py: 0.25,
                }}
              >
                Day {i + 1}
              </Box>
              <Typography component="h3" variant="h3" sx={{ mt: 1.5 }}>
                {d.title}
              </Typography>
              <Box
                component="ul"
                sx={{ m: 0, mt: 1.25, pl: 2.25, display: 'grid', gap: 0.75, color: 'text.secondary' }}
              >
                {d.jobs.map((j) => (
                  <li key={j}>{j}</li>
                ))}
              </Box>
              <TextLink href={d.href} sx={{ display: 'inline-block', mt: 1.25, py: 0.75, fontWeight: 700 }}>
                {d.name}
              </TextLink>
            </Box>
            <Box sx={{ bgcolor: COLOR.tint, px: { xs: 2.5, xl: 3 }, py: 1.25 }}>
              <Tick list={`trial-${t.id}`} id={String(i)}>
                <b>It passes if:</b> {d.pass}
              </Tick>
            </Box>
          </Box>
        ))}
        <Box
          component="li"
          sx={{
            bgcolor: 'primary.main',
            color: '#fff',
            borderRadius: '6px',
            p: { xs: 2.5, xl: 3 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <TrialScore list={`trial-${t.id}`} total={t.days.length} />
          <Box>
            <ButtonLink href="/contact" place="trial_score" variant="contained" color="secondary">
              Tell us how it went
            </ButtonLink>
          </Box>
        </Box>
      </Reveal>
    ))}
  </Panels>
);
