import Box from '@mui/material/Box';
import { Bubble } from './Bubble';
import { CaptionedScreen } from './Screen';

/** Why the wording matters, for the message templates. */
export const AskedTwice = () => (
  <CaptionedScreen title="The same bill, asked twice">
    <Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
      <Bubble mine>Sir payment pending since long. Kindly do the needful at the earliest.</Bubble>
      <Box sx={{ alignSelf: 'flex-end', color: 'text.secondary' }}>Seen. No reply.</Box>
      <Bubble mine>Hello Kumar, ₹12,500 on bill 42 is still open. Which day this week can I expect it?</Bubble>
      <Bubble>Thursday, by UPI.</Bubble>
    </Box>
  </CaptionedScreen>
);
