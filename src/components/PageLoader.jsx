import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOADER_PILLS, PROFILE } from "../data/portfolioData";

export function PageLoader({ onDone }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || window.location.hash === "#works") {
      setHidden(true);
      onDone?.();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            setHidden(true);
            onDone?.();
          }, 720);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.55, delay: exiting ? 0.18 : 0, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="ld__stack">
            {LOADER_PILLS.map((pill, i) => (
              <motion.div
                key={pill.label}
                className="ld__pill"
                style={{ "--k": i, "--c": pill.bg, "--t": pill.fg }}
                initial={{ opacity: 0, y: -26, scale: 0.94 }}
                animate={
                  exiting
                    ? {
                        opacity: 0,
                        x: `${pill.dir * 115}vw`,
                        rotate: pill.dir * 4,
                      }
                    : { opacity: 1, y: 0, scale: 1 }
                }
                transition={{
                  duration: exiting ? 0.72 : 0.65,
                  delay: exiting ? i * 0.04 : 0.06 + i * 0.08,
                  ease: exiting ? [0.7, 0, 0.25, 1] : [0.16, 1, 0.3, 1],
                }}
              >
                <span>{pill.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="ld__hud"
            animate={{ opacity: exiting ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="ld__top">
              <span>
                <b>{PROFILE.name}</b> &middot; Portfolio
              </span>
              <span>Frontend &middot; Backend &middot; Database &middot; DevOps</span>
            </div>
            <div className="ld__bot">
              <p className="ld__num">
                <small>Opening up the work</small>
                <span>{String(count).padStart(3, "0")}</span>
              </p>
              <div className="ld__bar">
                <motion.i
                  style={{ scaleX: count / 100 }}
                  transition={{ ease: "linear", duration: 0.05 }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
