import ArrowForward from '@mui/icons-material/ArrowForward';
import Typography from '@mui/material/Typography';
import { Picture } from '@/components/illustrations/Picture';
import { ButtonLink, TextLink } from '@/components/ui/links';
import { SlugIcon } from '@/components/ui/SlugIcon';
import { type ModuleContent, modulePath, modulesOf, SUITES } from '@/content/modules';
import { firstShot, MODULE_PROOFS } from '@/content/proofs';
import { Counter, type CounterPart } from './Counter';

/** The point whose picture suits the screen best, where that isn’t the first one. */
const BEST: Record<string, number> = { 'multi-firm-and-branches': 2, 'security-and-roles': 1 };

const part = (m: ModuleContent): CounterPart => ({
  slug: m.slug,
  name: m.name,
  icon: <SlugIcon slug={m.slug} />,
  picture: <Picture shot={firstShot(MODULE_PROOFS[m.slug][BEST[m.slug] ?? 0])} />,
  words: (
    <>
      <Typography sx={{ lineHeight: 1.45 }}>{m.summary}</Typography>
      <TextLink
        href={modulePath(m)}
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, py: 0.5, fontWeight: 700 }}
      >
        {m.name}
        <ArrowForward aria-hidden sx={{ fontSize: '1.15rem' }} />
      </TextLink>
    </>
  ),
});

export const SuiteCounter = () => (
  <Counter
    sides={[
      {
        name: 'You sell goods',
        text: `${SUITES['sale-management'].for}.`,
        parts: modulesOf('sale-management').map(part),
        button: (
          <ButtonLink href="/sale-management" place="home_suites" variant="contained" endIcon={<ArrowForward />}>
            See Sale Management
          </ButtonLink>
        ),
      },
      {
        name: 'You serve clients',
        text: `${SUITES['client-management'].for}.`,
        parts: modulesOf('client-management').map(part),
        more: { name: 'On both sides', parts: modulesOf('platform').map(part) },
        button: (
          <ButtonLink href="/client-management" place="home_suites" variant="contained" endIcon={<ArrowForward />}>
            See Client Management
          </ButtonLink>
        ),
      },
    ]}
  />
);
