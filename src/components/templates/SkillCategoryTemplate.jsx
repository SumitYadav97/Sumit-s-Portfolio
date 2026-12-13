import { motion } from "framer-motion";

export function SkillCategoryTemplate({ category, index }) {
  return (
    <motion.article
      className="skill-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
    >
      <div className="skill-card__top">
        <span className="skill-card__num">{category.num}</span>
        <h3>{category.title}</h3>
      </div>
      <p className="skill-card__desc">{category.description}</p>
      <ul className="icon-row">
        {category.items.map((item, idx) => (
          <motion.li
            key={item.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.06 + idx * 0.04,
              type: "spring",
              stiffness: 320,
              damping: 24,
            }}
            whileHover={{ y: -3, scale: 1.06 }}
          >
            <img
              src={item.src}
              alt={item.name}
              width="34"
              height="34"
              className={item.invertInDark ? "inv-dark" : ""}
              loading="lazy"
            />
            <span>{item.name}</span>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}
