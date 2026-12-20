import Logo from "../components/Logo.jsx";
import { contact } from "../data.js";
import { useLang } from "../i18n/context.js";
import { privacyPath } from "../routes.js";

function currentYear(locale, fallback) {
  try {
    return new Intl.DateTimeFormat(locale, { year: "numeric" }).format(new Date());
  } catch {
    return fallback;
  }
}

export default function Footer() {
  const { lang, translations } = useLang();
  const year = currentYear(translations.intl, translations.footer.fallbackYear);
  const links = [
    contact.instagram ? { label: "Instagram", href: `https://instagram.com/${contact.instagram.replace(/^@/, "")}` } : null,
    contact.github ? { label: "GitHub", href: contact.github } : null,
    contact.linkedin ? { label: "LinkedIn", href: contact.linkedin } : null,
    contact.email ? { label: "Email", href: `mailto:${contact.email}` } : null,
  ].filter(Boolean);
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span className="logo" role="img" aria-label={translations.brand}>
          <Logo variant="full" />
        </span>
        <span className="footer__meta">
          {links.map((l) => (
            <a key={l.label} className="footer__link" href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}>
              {l.label}
            </a>
          ))}
          <a className="footer__link" href={privacyPath(lang)}>
            {translations.footer.privacy}
          </a>
          <span>{translations.footer.rights.replace("{year}", year)}</span>
        </span>
      </div>
    </footer>
  );
}
