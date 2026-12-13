import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "../data/portfolioData";

const SKILLS_FLAT = [
  "HTML5", "CSS3", "JavaScript", "React.js", "Next.js",
  "Bootstrap", "Python", "FastAPI", "MySQL", "SQLite",
  "Git", "GitHub", "VS Code", "Docker", "Linux",
];

export function HoloCardModal({ isOpen, onClose }) {
  const [flipped, setFlipped] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(smoothY, [-1, 1], [13, -13]);
  const rotateY = useTransform(smoothX, [-1, 1], [-15, 15]);
  const foilX = useTransform(smoothX, [-1, 1], ["18%", "-18%"]);
  const foilY = useTransform(smoothY, [-1, 1], ["10%", "-10%"]);

  useEffect(() => {
    if (!isOpen) {
      setFlipped(false);
      mouseX.set(0);
      mouseY.set(0);
      return;
    }
    document.body.classList.add("modal-open");
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, mouseX, mouseY]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="holo"
          className="holo"
          role="dialog"
          aria-modal="true"
          aria-label="Sumit Ability Card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="holo__scrim" onClick={onClose} />
          <motion.button
            type="button"
            className="holo__close"
            onClick={onClose}
            aria-label="Close ability card"
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.94 }}
          >
            &times;
          </motion.button>

          <motion.div
            className="holo__stage"
            initial={{ opacity: 0, y: 26, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <motion.button
              type="button"
              className="hc"
              onClick={() => setFlipped((f) => !f)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              aria-label="Flip ability card"
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
              <span className="hc__aura" aria-hidden="true" />
              <motion.span
                className="hc__in"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
              >
                <span className="hc__face hc__front">
                  <motion.span
                    className="hc__foil"
                    aria-hidden="true"
                    style={{ x: foilX, y: foilY }}
                  />
                  <span className="hc__content">
                    <span className="hc__top">
                      <span>ABILITY CARD &middot; 2026</span>
                      <span className="hc__lv">FULL STACK</span>
                    </span>
                    <span className="hc__win">
                      <img src={PROFILE.avatarUrl} alt={PROFILE.name} />
                    </span>
                    <span className="hc__meta">
                      <strong>{PROFILE.name}</strong>
                      <span>React &bull; Next.js &bull; Python &bull; FastAPI &bull; SQL</span>
                    </span>
                    <span className="hc__stats">
                      <span>
                        <b>Frontend</b>
                        <small>React, Next.js, JS, CSS</small>
                      </span>
                      <span>
                        <b>Backend</b>
                        <small>Python, FastAPI, REST</small>
                      </span>
                      <span>
                        <b>Data &amp; Ops</b>
                        <small>MySQL, SQLite, Docker</small>
                      </span>
                    </span>
                    <span className="hc__hint">Move pointer to tilt &bull; Click to flip</span>
                  </span>
                </span>

                <span className="hc__face hc__back">
                  <motion.span
                    className="hc__foil"
                    aria-hidden="true"
                    style={{ x: foilX, y: foilY }}
                  />
                  <span className="hc__content">
                    <span className="hc__top">
                      <span>ARSENAL &amp; FOCUS</span>
                      <span className="hc__lv">15 TOOLS</span>
                    </span>
                    <span className="hc__back-title">Full Stack Toolkit</span>
                    <span className="hc__back-grid">
                      {SKILLS_FLAT.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </span>
                    <span className="hc__focus-box">
                      <b>Current Focus</b>
                      <small>
                        Building Full Stack Web Apps, FastAPI REST APIs, SQL databases &amp;
                        Docker/Linux DevOps workflows.
                      </small>
                    </span>
                    <span className="hc__hint">Click to flip back</span>
                  </span>
                </span>
              </motion.span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
