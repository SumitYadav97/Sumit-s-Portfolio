import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

const CIRCUMFERENCE = 2 * Math.PI * 24;

export function BackToTop({ onGoTop }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > 360);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="totop"
          onClick={onGoTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
        >
          <svg className="ring" viewBox="0 0 52 52" aria-hidden="true">
            <motion.circle
              cx="26"
              cy="26"
              r="24"
              strokeDasharray={CIRCUMFERENCE}
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
