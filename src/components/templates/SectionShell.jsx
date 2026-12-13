import { motion } from "framer-motion";

export function SectionShell({ id, className = "", ariaLabelledBy, children }) {
  return (
    <motion.section
      id={id}
      className={className}
      aria-labelledby={ariaLabelledBy}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
