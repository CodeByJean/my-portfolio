import { useSyncedLang } from "@/hooks/useSyncedLang";
import { translations } from "@/data/i18n";
import ProjectItem from "@/components/ui/ProjectItem";

export default function ProjectIsland() {
  const [lang] = useSyncedLang();
  const t = translations[lang].project;

  const allTags = Array.from(
    new Set(t.projectItems.flatMap((p: any) => p.tags))
  ).sort() as string[];

  return (
    <section id="projects" className="section projects">
      <header className="projects-header">
        <h2 className="text-with-numeral">{t.heading}</h2>
      </header>
      <ProjectItem
        projects={t.projectItems}
        allTags={allTags}
        allLabel={t.allLabel}
      />
    </section>
  );
}
