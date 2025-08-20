import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";
import ImageAbout from "@/assets/image_about.webp";

export default function AboutIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].about;

  return (
    <section
      id="about"
      className="section about"
      aria-labelledby="about-heading"
    >
      <div className="about-content">
        <h2
          id="about-heading"
          className="about-title text-with-numeral"
          dangerouslySetInnerHTML={{ __html: t.heading }}
        />

        <div className="about-description">
          <p dangerouslySetInnerHTML={{ __html: t.description }} />
          <p dangerouslySetInnerHTML={{ __html: t.description2 }} />
          <p dangerouslySetInnerHTML={{ __html: t.description3 }} />
          <p dangerouslySetInnerHTML={{ __html: t.description4 }} />
        </div>
      </div>

      <div className="about-image-container">
        <img
          src={ImageAbout.src}
          alt={t.imageLabel}
          title={t.imageLabel}
          aria-label={t.imageLabel}
          className="about-image"
          width="400"
          height="500"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
