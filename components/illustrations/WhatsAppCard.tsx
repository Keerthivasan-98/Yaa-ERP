import { BILL_MESSAGE } from '@/content/samples';
import { Chat } from './Chat';
import { CaptionedScreen } from './Screen';

/** The message that opens in WhatsApp from a bill. */
export const WhatsAppCard = () => (
  <CaptionedScreen title="WhatsApp, Customer A">
    <Chat says={BILL_MESSAGE} />
  </CaptionedScreen>
);
