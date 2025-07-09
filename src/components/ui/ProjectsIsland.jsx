import { useState, useMemo, useEffect, useRef } from "react";

export default function ProjectsIsland({ projects, allTags }) {
  const [activeTag, setActiveTag] = useState("all");
  const [displayed, setDisplayed] = useState(projects.map((p) => p.name));
  const [leaving, setLeaving] = useState([]);
  const [pendingTag, setPendingTag] = useState(null);
  const animDuration = 400; // ms
  const timeoutRef = useRef();

  const filteredProjects = useMemo(() => {
    if (activeTag === "all") return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [activeTag, projects]);

  // Sincroniza animaciones: primero salen, luego entran
  const handleTagChange = (tag) => {
    if (tag === activeTag) return;

    const filteredNames = (
      tag === "all" ? projects : projects.filter((p) => p.tags.includes(tag))
    ).map((p) => p.name);

    const toLeave = displayed.filter((name) => !filteredNames.includes(name));

    if (toLeave.length > 0) {
      setLeaving(toLeave);
      setPendingTag(tag);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setDisplayed(filteredNames);
        setLeaving([]);
        setActiveTag(tag);
        setPendingTag(null);
      }, animDuration);
    } else {
      setDisplayed(filteredNames);
      setActiveTag(tag);
      setLeaving([]);
      setPendingTag(null);
    }
  };

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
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

  const getCardClass = (name) => {
    if (leaving.includes(name)) return "card card--leave card--backOutLeft";
    if (displayed.includes(name)) return "card card--enter card--backInRight";
    return "card";
  };

  return (
    <section id="projects" className="section projects">
      <div className="projects-filters">
        <button
          className={`tech-chip${activeTag === "all" ? " active" : ""}`}
          data-tag="all"
          type="button"
          onClick={() => handleTagChange("all")}
        >
          Todos
        </button>
        <hr className="vertical" />
        {allTags.map((tag) => (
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
      <div className="projects-list">
        {allToShow.map((project, idx) => (
          <article
            className={getCardClass(project.name)}
            aria-label={project.name}
            data-tags={project.tags.join(",")}
            data-index={idx}
            data-key={project.name}
            key={project.name}
          >
            <header className="card-header">
              <img
                src={project.image || "https://picsum.photos/id/1015/384/216"}
                alt={`Captura del proyecto ${project.name}`}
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
