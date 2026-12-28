// Blocks for Pricing, Contact, About and Why YAA ERP.
import ArrowForward from '@mui/icons-material/ArrowForward';
import MailOutlined from '@mui/icons-material/MailOutlined';
import { DOES, DOES_NOT, SMALL_PRINT, SUPPORT_LINES } from '@/content/company';
import { SITE } from '@/lib/site';
import { whole } from '@/lib/text';
import s from './company.module.css';
import { TextLink } from './links';
import { Reveal } from './motion';
import { CopyButton } from './tools/kit';

/** An ordinary quotation with a marker pen through it. The question that a line leaves open stands beside the line. */
export const SmallPrint = () => (
  <figure className={s.quote}>
    <div className={s.head}><b>Quotation</b><span>Any Software Company</span></div>
    <Reveal component="ol">
      {SMALL_PRINT.map(({ line, value, ask, why }) => (
        <li key={line}>
          <div className={s.line}><mark>{line}</mark><span>{value}</span></div>
          <div className={s.note}><b>{ask}</b>{why}</div>
        </li>
      ))}
    </Reveal>
    <figcaption><span>An example. It isn’t from a real company.</span><CopyButton variant="contained" text={`Before we decide, please answer these in writing:\n${SMALL_PRINT.map((x, i) => `${i + 1}. ${x.ask}`).join('\n')}`} label="Copy the five questions" /></figcaption>
  </figure>
);

/** What a reply needs, on a form that opens as an email. */
export const SupportSlip = () => {
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('Help with YAA ERP')}&body=${encodeURIComponent(SUPPORT_LINES.map((l) => `${l}: `).join('\n\n'))}`;
  return (
    <div className={s.slip}>
      <h3>Already using YAA ERP?</h3>
      <p>These five lines are enough for us to look into it. The button opens an email with them written out.</p>
      <ul>{SUPPORT_LINES.map((l) => <li key={l}>{l}<i aria-hidden /></li>)}</ul>
      <a className={s.mail} href={mail}><MailOutlined aria-hidden />Open the email</a>
      <p>Or write to <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>. You can attach a screenshot there.</p>
    </div>
  );
};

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
    <ul>{SIGNS.map(([name, text, href]) => <li key={href} className="lift"><span><TextLink className="stretch" href={href} color="inherit" underline="hover" event="cta_click" place="lobby_board">{name}</TextLink><small>{text}</small></span><ArrowForward aria-hidden className="go" /></li>)}</ul>
  </nav>
);

/** The label on the back of the machine: what it is, what it needs, and what not to use it for. */
export const RatingPlate = ({ rows, caution }: { rows: [name: string, value: string][]; caution: string }) => (
  <figure className={s.plate}>
    <i aria-hidden /><i aria-hidden /><i aria-hidden /><i aria-hidden />
    <figcaption>{SITE.name}<span>Fact plate</span></figcaption>
    <dl>
      {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      <div className={s.caution}><dt>Not for</dt><dd>{caution}</dd></div>
    </dl>
  </figure>
);

/** Both sides of the account. What it does not do gets as much room as what it does. */
export const Ledger = () => (
  <Reveal className={s.ledger}>
    <section aria-labelledby="ledger-does">
      <h3 id="ledger-does">It does</h3>
      <ul>{DOES.map(([does, href]) => <li key={href} className="lift"><TextLink className="stretch" href={href} color="inherit" underline="hover">{whole(does)}</TextLink><ArrowForward aria-hidden className="go" /></li>)}</ul>
      <p>In one login</p>
    </section>
    <section aria-labelledby="ledger-not">
      <h3 id="ledger-not">It doesn’t, today</h3>
      <ul>{DOES_NOT.map(([not, instead]) => <li key={not}><b>{whole(not)}</b><span>{instead}</span></li>)}</ul>
      <p>Better to know now</p>
    </section>
  </Reveal>
);
