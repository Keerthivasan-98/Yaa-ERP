import ArrowForward from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import { TRIAL_URL } from '@/lib/site';
import { ButtonLink } from './links';

/** `more` is the second button. The features page needs its own, because the usual one leads there. */
export const TrialButtons = ({
  place,
  onInk,
  more = { name: 'See all features', href: '/features' },
}: {
  place: string;
  onInk?: boolean;
  more?: { name: string; href: string };
}) => (
  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, '& > *': { flex: { xs: '1 1 auto', sm: '0 0 auto' } } }}>
    <ButtonLink
      href={TRIAL_URL}
      event="start_trial_click"
      place={place}
      variant="contained"
      color={onInk ? 'secondary' : 'primary'}
      size="large"
      endIcon={<ArrowForward />}
    >
      Start 7-day free trial
    </ButtonLink>
    {TRIAL_URL === '/demo' ? null : (
      <ButtonLink href="/demo" event="book_demo_click" place={place} variant="outlined" color="inherit" size="large">
        Book a demo
      </ButtonLink>
    )}
    {TRIAL_URL === '/demo' ? (
      <ButtonLink href={more.href} place={place} variant="outlined" color="inherit" size="large">
        {more.name}
      </ButtonLink>
    ) : null}
  </Box>
);
