import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";
import ImageHero from "@/assets/image_hero.webp";
import SocialLinks from "@/components/ui/SocialLinks";
import { socialLinks } from "@/data/socialLinks";

export default function HeroIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].hero;

  return (
    <section id="home" className="section hero">
      <div className="hero-content">
        <h1 className="text-white">
          <span dangerouslySetInnerHTML={{ __html: t.title }} />
        </h1>
        <p className="text-secondary">{t.description}</p>
        <SocialLinks links={socialLinks} lang={lang} />
      </div>
      <div className="hero-image">
        <img
          src={ImageHero.src}
          alt={t.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="available-to-work-content">
          <span className="available-to-work">{t.available}</span>
        </div>
      </div>
    </section>
  );
}
