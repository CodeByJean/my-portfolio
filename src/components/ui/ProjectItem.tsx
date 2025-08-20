import { useState, useMemo, useEffect, useRef, useCallback } from "react";

const ANIMATION_DURATION = 400;

interface Project {
  name: string;
  description: string;
  tags: string[];
  image?: string;
  live?: string;
  source?: string;
}

interface ProjectItemProps {
  projects: Project[];
  allTags: string[];
  allLabel: string;
}

type AnimationState = {
  displayed: string[];
  leaving: string[];
  pendingTag: string | null;
  activeTag: string;
};
/**
 * A component that displays a filterable grid of projects with smooth animations
 * when filtering by tags.
 *
 * @component
 * @param {ProjectItemProps} props - The component props
 * @returns {JSX.Element} The rendered component
 * @throws Will throw an error if required props are missing or invalid
 */
export default function ProjectItem({
  projects,
  allTags,
  allLabel,
}: ProjectItemProps) {
  if (!Array.isArray(projects) || !Array.isArray(allTags)) {
    throw new Error("Projects and allTags must be arrays");
  }

  const [animationState, setAnimationState] = useState<AnimationState>({
    activeTag: "all",
    displayed: projects.map((p) => p.name),
    leaving: [],
    pendingTag: null,
  });

  const { activeTag, displayed, leaving, pendingTag } = animationState;
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeTag === "all") return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [activeTag, projects]);

  const updateAnimationState = useCallback(
    (updates: Partial<AnimationState>) => {
      setAnimationState((prev) => ({
        ...prev,
        ...updates,
      }));
    },
    []
  );

  const handleTagChange = useCallback(
    (tag: string) => {
      if (tag === activeTag || pendingTag) return;

      const filteredNames = (
        tag === "all" ? projects : projects.filter((p) => p.tags.includes(tag))
      ).map((p) => p.name);

      const toLeave = displayed.filter((name) => !filteredNames.includes(name));

      if (toLeave.length > 0) {
        updateAnimationState({
          leaving: toLeave,
          pendingTag: tag,
        });

        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          updateAnimationState({
            displayed: filteredNames,
            leaving: [],
            activeTag: tag,
            pendingTag: null,
          });
        }, ANIMATION_DURATION);
      } else {
        updateAnimationState({
          displayed: filteredNames,
          activeTag: tag,
          leaving: [],
          pendingTag: null,
        });
      }
    },
    [activeTag, displayed, pendingTag, projects, updateAnimationState]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const allToShow = useMemo(() => {
    const filteredNames = filteredProjects.map((p) => p.name);
    const leavingProjects = projects.filter((p) => leaving.includes(p.name));
    const showingProjects = projects.filter((p) =>
      filteredNames.includes(p.name)
    );

    if (leaving.length > 0) {
      return [
        ...showingProjects.filter((p) => leaving.includes(p.name)),
        ...leavingProjects.filter((p) => !filteredNames.includes(p.name)),
      ];
    }

    return [
      ...showingProjects,
      ...leavingProjects.filter((p) => !filteredNames.includes(p.name)),
    ];
  }, [filteredProjects, leaving, projects]);

  const getCardClass = useCallback(
    (name: string) => {
      if (leaving.includes(name)) return "card card--leave card--backOutLeft";
      if (displayed.includes(name)) return "card card--enter card--backInRight";
      return "card";
    },
    [displayed, leaving]
  );

  return (
    <section id="projects" className="section projects">
      <div className="projects-filters">
        <div className="projects-filters-container">
          <button
            className={`tech-chip${activeTag === "all" ? " active" : ""}`}
            data-tag="all"
            type="button"
            onClick={() => handleTagChange("all")}
            disabled={!!pendingTag}
          >
            {allLabel}
          </button>
          <hr className="vertical" />
          {[...allTags]
            .sort((a, b) => a.localeCompare(b))
            .map((tag) => (
              <button
                key={tag}
                className={`tech-chip${activeTag === tag ? " active" : ""}`}
                data-tag={tag}
                type="button"
                onClick={() => handleTagChange(tag)}
                disabled={!!pendingTag}
              >
                {tag}
              </button>
            ))}
        </div>
      </div>
      <div className="projects-list">
        {allToShow.map((project, idx) => (
          <article
            className={getCardClass(project.name)}
            aria-label={project.name}
            data-tags={project.tags.join(",")}
            data-index={idx}
            data-key={project.name}
            key={project.name}
            style={{
              transition: `opacity ${ANIMATION_DURATION}ms ease-out, transform ${ANIMATION_DURATION}ms ease-out`,
            }}
          >
            <header className="card-header">
              <img
                src={project.image || "https://picsum.photos/id/1015/384/216"}
                alt={`Captura del proyecto ${project.name}`}
                aria-label={`Captura del proyecto ${project.name}`}
                title={`Captura del proyecto ${project.name}`}
                width="384"
                height="216"
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="project-image"
              />
            </header>
            <section
              className="card-tags"
              aria-label={`Tech stack to ${project.name}`}
            >
              <ul>
                {project.tags.map((tag) => (
                  <li className="text-with-numeral" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
            <main className="card-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </main>
            <footer className="card-footer">
              {project.live && (
                <a
                  href={project.live}
                  className="btn btn-primary"
                  aria-label={`Go to live project ${project.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live ⬌
                </a>
              )}
              {project.source && (
                <a
                  href={project.source}
                  className="btn btn-secondary"
                  aria-label={`Go to source code ${project.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source ⬌
                </a>
              )}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
