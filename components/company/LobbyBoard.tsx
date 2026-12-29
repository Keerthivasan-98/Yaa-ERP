import { GoArrow } from '@/components/ui/GoArrow';
import { TextLink } from '@/components/ui/links';
import s from './LobbyBoard.module.css';

const SIGNS: [name: string, text: string, href: string][] = [
  ['Prices', 'Say how big the business is, and ask', '/pricing'],
  ['A demo', 'Pick what you want to see', '/demo'],
  ['The free trial', 'Seven days, one small job a day', '/trial-plan'],
  ['A GST or billing term', 'Look it up in plain words', '/glossary'],
  ['Any other question', 'Search the answers', '/faq'],
];

/** The board in the lobby: where to go without waiting for a reply. */
export const LobbyBoard = () => (
  <nav className={s.board} aria-label="Other pages that may help">
    <h3>Or go straight there</h3>
    <ul>
      {SIGNS.map(([name, text, href]) => (
        <li key={href} className="lift">
          <span>
            <TextLink
              className="stretch"
              href={href}
              color="inherit"
              underline="hover"
              event="cta_click"
              place="lobby_board"
            >
              {name}
            </TextLink>
            <small>{text}</small>
          </span>
          <GoArrow />
        </li>
      ))}
    </ul>
  </nav>
);
