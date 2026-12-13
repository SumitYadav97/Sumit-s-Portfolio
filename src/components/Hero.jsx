import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FLIP_ROLES, PROFILE } from "../data/portfolioData";
import { PillButton } from "./templates/PillButton";

export function Hero({ onGo, onOpenContact, onOpenHolo }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % FLIP_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const currentRole = FLIP_ROLES[roleIndex];

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__vig" aria-hidden="true" />

      {/* Right Stage Visual & Ability Trigger */}
      <motion.div
        className="hero__stage"
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="fig">
          <div className="fig__backdrop" aria-hidden="true">
            <span className="fig__halo" />
          </div>

          <div className="fig__portrait">
            <img
              src={PROFILE.avatarUrl}
              alt={`${PROFILE.name} GitHub portrait`}
              className="fig__avatar"
            />
            <motion.div
              className="fig__badge fig__badge--top"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            >
              <span className="fig__dot" />
              <span>React &bull; Next.js &bull; FastAPI</span>
            </motion.div>
            <motion.div
              className="fig__badge fig__badge--mid"
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 5.2, ease: "easeInOut" }}
            >
              <span>Python &bull; SQL &bull; Docker</span>
            </motion.div>
            <div className="fig__code" aria-hidden="true">
              <code>const stack = [&quot;React&quot;, &quot;Next.js&quot;, &quot;FastAPI&quot;, &quot;SQL&quot;];</code>
            </div>
          </div>

          <motion.button
            type="button"
            className="fig__card"
            onClick={onOpenHolo}
            aria-haspopup="dialog"
            aria-controls="holo"
            whileHover={{ y: -4, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
          >
            My ability card
          </motion.button>
        </div>
      </motion.div>

      <div className="shell hero__content">
        <div className="hero__left">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            {PROFILE.role}
          </motion.p>

          <h1 className="h1">
            <span className="sr-only">
              Hi, I&apos;m {PROFILE.shortName}. I build Full Stack Web Apps with React, Next.js, Python, FastAPI, SQL, and DevOps.
            </span>
            <span aria-hidden="true">
              <span className="line">
                <motion.span
                  style={{ display: "inline-block" }}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  Hi, I&apos;m {PROFILE.shortName}.
                </motion.span>
              </span>
              <span className="line">
                <motion.span
                  className="soft"
                  style={{ display: "inline-block" }}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  I build
                </motion.span>
              </span>

              <span className="cal-line">
                <motion.span
                  className="cal"
                  onClick={() => setRoleIndex((prev) => (prev + 1) % FLIP_ROLES.length)}
                  title="Click to flip"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="cal__body">
                    <span className="cal__stand" />
                    <span className="cal__stack">
                      <span className="cal__back">
                        <span className="cal__holes" />
                      </span>
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={currentRole.word}
                          className="cal__face"
                          initial={{ rotateX: 85, opacity: 0 }}
                          animate={{ rotateX: 0, opacity: 1 }}
                          exit={{ rotateX: -120, opacity: 0 }}
                          transition={{
                            duration: 0.58,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <span className="cal__holes" />
                          <span className="cal__word">{currentRole.word}</span>
                          <span className="cal__no">{currentRole.no}</span>
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="cal__rings" />
                  </span>
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            className="ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <PillButton variant="dark" withArrow onClick={onOpenContact}>
              Connect with me
            </PillButton>
            <PillButton variant="outline" onClick={() => onGo("works")}>
              See my work
            </PillButton>
            <PillButton variant="ghost" href={PROFILE.githubUrl}>
              GitHub &#8599;
            </PillButton>
          </motion.div>
        </div>
      </div>

      <div className="shell hero__bar">
        <span>
          <i className="status-dot" aria-hidden="true" />
          {PROFILE.availability}
        </span>
        <span className="mid">{PROFILE.locationLabel}</span>
        <span>
          Scroll to explore <i aria-hidden="true">&darr;</i>
        </span>
      </div>
    </section>
  );
}
