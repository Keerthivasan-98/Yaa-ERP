import MailOutlined from '@mui/icons-material/MailOutlined';
import { TextLink } from '@/components/ui/links';
import { SUPPORT_LINES } from '@/content/company';
import { SITE } from '@/lib/site';
import s from './SupportSlip.module.css';

/** What a reply needs, on a form that opens as an email. */
export const SupportSlip = () => {
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('Help with YAA ERP')}&body=${encodeURIComponent(SUPPORT_LINES.map((l) => `${l}: `).join('\n\n'))}`;
  return (
    <div className={s.slip}>
      <h3>Already using YAA ERP?</h3>
      <p>These five lines are enough for us to look into it. The button opens an email with them written out.</p>
      <ul>
        {SUPPORT_LINES.map((l) => (
          <li key={l}>
            {l}
            <i aria-hidden />
          </li>
        ))}
      </ul>
      <a className={s.mail} href={mail}>
        <MailOutlined aria-hidden />
        Open the email
      </a>
      <p>
        Or write to <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>. You can attach a screenshot there.
      </p>
    </div>
  );
};
