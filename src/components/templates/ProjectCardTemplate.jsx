import { motion } from "framer-motion";

export function ProjectCardTemplate({ repo, handle }) {
  return (
    <motion.article
      layout
      className="repo-card"
      initial={{ opacity: 0, scale: 0.95, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 10 }}
      transition={{
        layout: { type: "spring", stiffness: 320, damping: 28 },
        duration: 0.3,
      }}
      whileHover={{ y: -5 }}
    >
      <div className="repo-card__top">
        <span className="repo-card__cat">{repo.category}</span>
        <span className="repo-card__lang">{repo.lang}</span>
      </div>
      <h4>{repo.name}</h4>
      <p>{repo.description}</p>
      <div className="repo-card__foot">
        <span>
          {handle}/{repo.name}
        </span>
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          View Repo &#8599;
        </a>
      </div>
    </motion.article>
  );
}
