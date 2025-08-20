import { useSyncedLang } from "@/hooks/useSyncedLang";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { translations } from "@/data/i18n";
import Logo from "@/assets/logo.svg";
import { navigation } from "@/data/navigation";

const SUPPORTED_LANGS = ["es", "en"];

export default function NavbarIsland() {
  const [lang, changeLang] = useSyncedLang();
  const isSticky = useScrollPosition();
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
          <div className="navbar-menu" role="menu">
            <div>
              {navigation.map((link) => {
                const text = t[link.key] || link.key;
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    className="navbar-link text-with-numeral"
                  >
                    {text}
                  </a>
                );
              })}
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
