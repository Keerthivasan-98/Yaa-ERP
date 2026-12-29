import ArrowForward from '@mui/icons-material/ArrowForward';
import AutoAwesome from '@mui/icons-material/AutoAwesome';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { Reply } from '@/components/illustrations/Reply';
import { ButtonLink } from '@/components/ui/links';
import { ANSWERS } from '@/content/answers';
import { COLOR } from '@/lib/tokens';
import { AskBox } from './AskBox';

export const AskCopilot = ({
  questions,
  title = 'Or just ask.',
  text = 'AI Copilot answers from your own data, within what your role can see. Tap a question and watch.',
  event = 'module_ask',
}: {
  questions: string[];
  title?: ReactNode;
  text?: string;
  event?: string;
}) => (
  <AskBox
    icon={<AutoAwesome aria-hidden sx={{ fontSize: '1.3rem' }} />}
    items={questions.map((q) => ({ q, answer: <Reply {...ANSWERS[q]} />, email: ANSWERS[q].email }))}
  >
    <Typography variant="h2" sx={{ textWrap: 'balance' }}>
      {title}
    </Typography>
    <Typography sx={{ mt: 2, mb: 2.5, color: COLOR.inkSoft, maxWidth: '34rem' }}>{text}</Typography>
    <ButtonLink href="/ai-copilot" place={event} variant="outlined" color="inherit" endIcon={<ArrowForward />}>
      Meet AI Copilot
    </ButtonLink>
  </AskBox>
);
