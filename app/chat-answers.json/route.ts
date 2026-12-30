import { chatAnswers } from '@/lib/chatAnswers';

export const dynamic = 'force-static';

/** What the chat knows. It is fetched when a visitor opens the chat, and the questions are looked up in the browser. */
export const GET = () => Response.json(chatAnswers());
