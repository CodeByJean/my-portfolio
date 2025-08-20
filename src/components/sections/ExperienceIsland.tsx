import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";

export default function ExperienceIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].experience;

  return (
    <section
      id="experience"
      className="section timeline-section"
      aria-labelledby="experience-heading"
    >
      <header className="timeline-header">
        <h2 id="experience-heading" className="text-with-numeral">
          {t.heading}
        </h2>
      </header>
      <ol className="timeline" aria-label={t.heading}>
        {t.experienceItem.map((exp) => (
          <li
            className="timeline-item"
            aria-labelledby={`exp-${exp.id}`}
            key={exp.id}
          >
            <div className="timeline-marker" aria-hidden="true"></div>
            <div className="timeline-content">
              <h3 className="timeline-position">
                {exp.position}
                <span className="timeline-years">{exp.years}</span>
              </h3>
              <p className="timeline-company">
                <span aria-label={`${t.companyLabel}`}>{exp.company}</span>
              </p>
              <ul className="timeline-functions" aria-label={t.functionsLabel}>
                {exp.functions.map((fn, i) => (
                  <li key={i}>{fn}</li>
                ))}
              </ul>
              <ul className="timeline-tech" aria-label={t.techLabel}>
                {exp.tech.map((tech, i) => (
                  <li
                    className="text-with-numeral tech-chip"
                    tabIndex={0}
                    role="listitem"
                    aria-label={`${t.techAria}${tech}`}
                    key={tech}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
