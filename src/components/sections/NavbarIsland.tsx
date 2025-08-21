import { useSyncedLang } from "@/hooks/useSyncedLang";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { translations } from "@/data/i18n";
import Logo from "@/assets/logo.svg";
import { navigation } from "@/data/navigation";
import { useState } from "react";

const SUPPORTED_LANGS = ["es", "en"];

export default function NavbarIsland() {
  const [lang, changeLang] = useSyncedLang();
  const isSticky = useScrollPosition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[lang].navbar;
  return (
    <>
      {isSticky && (
        <div className="navbar-placeholder" style={{ height: "82px" }} />
      )}
      <nav
        className={`navbar${isSticky ? " is-sticky" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="navbar-content">
          <div className="navbar-brand">
            <a className="navbar-logo" href="#" aria-label="Home">
              <img
                src={Logo.src}
                alt="CodeByJean - Home"
                width={160}
                height={40}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </a>
          </div>

          <button
            type="button"
            className={`navbar-toggle${isMenuOpen ? " active" : ""}`}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div
            className={`navbar-menu${isMenuOpen ? " active" : ""}`}
            role="menu"
          >
            <div className="mobile-menu-container">
              <div className="mobile-menu-links">
                {navigation.map((link, index) => {
                  const text = t[link.key] || link.key;
                  return (
                    <a
                      key={link.key}
                      href={link.href}
                      className="navbar-link text-with-numeral"
                      style={{ "--i": index } as React.CSSProperties}
                      onClick={(e) => {
                        const href = e.currentTarget.getAttribute("href");
                        e.preventDefault();
                        setIsMenuOpen(false);
                        // Reducimos el delay a 100ms, justo lo necesario para iniciar la animación
                        requestAnimationFrame(() => {
                          window.location.href = href;
                        });
                      }}
                    >
                      {text}
                    </a>
                  );
                })}
              </div>
            </div>
            <div className="navbar-lang-switcher-inline navbar-lang-desktop">
              {SUPPORTED_LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`lang-inline-btn${l === lang ? " active" : ""}`}
                  aria-pressed={l === lang}
                  aria-label={l.toUpperCase()}
                  onClick={() => changeLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
