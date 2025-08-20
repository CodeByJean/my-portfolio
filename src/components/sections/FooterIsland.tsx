import Logo from "@/assets/logo.svg";
import SocialLinks from "@/components/ui/SocialLinks";
import { socialLinks } from "@/data/socialLinks";
import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";

export default function FooterIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].footer;

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-logo">
          <a
            href="#home"
            aria-label={t.linkLabel}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src={Logo.src}
              alt={t.imageLabel}
              aria-label={t.imageLabel}
              title={t.imageLabel}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="footer-social">
          <SocialLinks links={socialLinks} lang={lang} />
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          <span dangerouslySetInnerHTML={{ __html: t.text }} />{" "}
          <a
            href="https://astro.build/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.astroLabel}
            className="footer-link"
          >
            Astro
          </a>
        </p>
      </div>
    </footer>
  );
}
