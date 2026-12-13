import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE, REPOSITORIES, SKILL_CATEGORIES } from "../data/portfolioData";
import { PillButton } from "./templates/PillButton";
import { ProjectCardTemplate } from "./templates/ProjectCardTemplate";
import { SectionShell } from "./templates/SectionShell";
import { SkillCategoryTemplate } from "./templates/SkillCategoryTemplate";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "web", label: "Web Apps" },
];

export function StackSection() {
  const [filter, setFilter] = useState("all");

  const filteredRepos = useMemo(() => {
    if (filter === "all") return REPOSITORIES;
    return REPOSITORIES.filter((repo) => repo.category === filter);
  }, [filter]);

  return (
    <SectionShell id="stack" className="stack-sec" ariaLabelledBy="stackTitle">
      <div className="shell">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Technical Arsenal &amp; Work</p>
            <h2 className="sec-h" id="stackTitle">
              Tools I build with &amp; repositories I&apos;ve shipped.
            </h2>
          </div>
          <PillButton variant="outline" href={PROFILE.githubUrl}>
            Explore GitHub Profile &#8599;
          </PillButton>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillCategoryTemplate key={category.id} category={category} index={idx} />
          ))}
        </div>

        <div className="repos-wrap">
          <div className="repos-head">
            <div>
              <p className="eyebrow">GitHub Repositories</p>
              <h3 className="repos-title">
                Selected work from{" "}
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                  @{PROFILE.handle}
                </a>
              </h3>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter repositories">
              {FILTERS.map((f) => {
                const isActive = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-btn ${isActive ? "active" : ""}`}
                    onClick={() => setFilter(f.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterPill"
                        className="filter-pill-bg"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      />
                    )}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="repos-grid">
            <AnimatePresence mode="popLayout">
              {filteredRepos.map((repo) => (
                <ProjectCardTemplate
                  key={repo.name}
                  repo={repo}
                  handle={PROFILE.handle}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
