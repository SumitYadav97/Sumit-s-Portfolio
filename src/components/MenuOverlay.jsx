import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DOORS, PROFILE } from "../data/portfolioData";

const LINKS = [
  { num: "01", label: "Home", target: "home" },
  { num: "02", label: "Behind the Doors", target: "works" },
  { num: "03", label: "Skills & GitHub Repos", target: "stack" },
  { num: "04", label: "About Me & Focus", target: "about" },
];

export function MenuOverlay({ isOpen, onClose, onGo, onOpenDoor, onOpenContact }) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("modal-open");
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="navm"
          className="navm"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="shell">
            <div className="navm__top">
              <span className="eyebrow">Navigation</span>
              <button
                type="button"
                className="icon-close"
                onClick={onClose}
                aria-label="Close menu"
              >
                &times;
              </button>
            </div>

            <div className="navm__grid">
              <ul className="navm__links">
                {LINKS.map((item, i) => (
                  <motion.li
                    key={item.target}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ x: 8 }}
                      onClick={() => {
                        onClose();
                        onGo(item.target);
                      }}
                    >
                      <span>{item.num}</span> {item.label}
                    </motion.button>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <motion.button
                    type="button"
                    whileHover={{ x: 8 }}
                    onClick={() => {
                      onClose();
                      onOpenContact();
                    }}
                  >
                    <span>05</span> Connect With Me
                  </motion.button>
                </motion.li>
              </ul>

              <div>
                <p className="eyebrow">Doors by Discipline</p>
                <div className="navm__doors">
                  {DOORS.map((door, idx) => (
                    <button
                      key={door.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onGo("works");
                        setTimeout(() => onOpenDoor(idx), 320);
                      }}
                    >
                      {door.title} &rarr;
                    </button>
                  ))}
                </div>
                <div className="navm__foot">
                  <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                    github.com/{PROFILE.handle} &#8599;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
