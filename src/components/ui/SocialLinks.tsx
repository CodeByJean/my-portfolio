import { translations } from "@/data/i18n";
import Linkedin from "@/assets/icons/Linkedin.svg";
import Github from "@/assets/icons/Github.svg";
import Getonboard from "@/assets/icons/Getonboard.svg";
import Discord from "@/assets/icons/Discord.svg";
import Email from "@/assets/icons/Email.svg";
import type { SocialLink } from "@/data/socialLinks";

const icons = {
  linkedin: Linkedin,
  github: Github,
  getonboard: Getonboard,
  discord: Discord,
  email: Email,
};

export default function SocialLinks({
  links,
  lang,
}: {
  links: SocialLink[];
  lang: string;
}) {
  const t = translations[lang].socialLinks;
  return (
    <ul className="social-links" role="list" aria-label={t.ariaLabel}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target={link.target}
            rel={link.rel}
            aria-label={t[link.id]?.ariaLabel || link.id}
            title={t[link.id]?.title || link.id}
            className="social-link"
          >
            <img
              src={icons[link.id as keyof typeof icons].src}
              alt={t[link.id]?.label || link.id}
              aria-hidden="true"
              loading="lazy"
            />
            <span className="sr-only">{t[link.id]?.label || link.id}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
