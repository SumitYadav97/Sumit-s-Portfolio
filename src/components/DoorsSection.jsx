import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { DOORS } from "../data/portfolioData";

export function DoorsSection({ activeDoorModal, onOpenDoor }) {
  const sectionRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 639.98px)").matches : false
  );
  const [cursorVisible, setCursorVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothCursorX = useSpring(cursorX, { stiffness: 500, damping: 35 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639.98px)");
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3,
  });

  // On mobile (< 640px), walk horizontally across all 4 doors as the user scrolls the sticky pin
  const mobileRowX = useTransform(smoothProgress, (p) => {
    if (!isMobile) return "0px";
    const step = p * (DOORS.length - 1);
    return `calc(-${step.toFixed(4)} * (var(--uw) + var(--ug)))`;
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!isMobile) return;
    const next = Math.min(DOORS.length - 1, Math.max(0, Math.round(p * (DOORS.length - 1))));
    setMobileIdx(next);
  });

  const activeIndex = isMobile ? mobileIdx : hoveredIdx;
  const current = DOORS[activeIndex ?? 0];
  const isFocused = !isMobile && hoveredIdx !== null;
  const infoSide = hoveredIdx !== null && hoveredIdx >= 2 ? "left" : "right";

  const handleDoorMouseMove = (e) => {
    if (isMobile) return;
    cursorX.set(e.clientX + 16);
    cursorY.set(e.clientY - 18);
  };

  const scrollToMobileDoor = (idx) => {
    setMobileIdx(idx);
    if (!sectionRef.current || !isMobile) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (idx / (DOORS.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="works"
      className={`doors ${isFocused ? "focus" : ""}`}
      aria-labelledby="doorsTitle"
    >
      <div className="doors__tex" aria-hidden="true" />

      {/* Desktop custom hover badge */}
      {!isMobile && (
        <motion.div
          className={`door-cursor ${cursorVisible ? "on" : ""}`}
          style={{ x: smoothCursorX, y: smoothCursorY }}
          aria-hidden="true"
        >
          Click to enter &rarr;
        </motion.div>
      )}

      <div className="doors__pin">
        <div className="shell doors__wall">
          <h2 className="sr-only" id="doorsTitle">
            My work, one door per discipline
          </h2>

          <motion.p
            className="paint"
            aria-hidden="true"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Magic happens <br className="mbr" />
            behind the doors
          </motion.p>

          <p className="doors__hint" aria-hidden="true">
            Hover a door to peek inside &middot; Click to enter
          </p>

          <div className="doors__stage">
            <motion.div
              className={`doors__row`}
              style={isMobile ? { x: mobileRowX } : undefined}
              onMouseLeave={() => {
                setHoveredIdx(null);
                setCursorVisible(false);
              }}
            >
              {DOORS.map((door, idx) => {
                const isOpen = activeDoorModal === idx;
                const isOn = activeIndex === idx;
                const rotateY = isOpen ? -76 : isOn ? -36 : 0;

                return (
                  <motion.div
                    key={door.id}
                    className={`unit ${isOn ? "on" : ""} ${isOpen ? "open" : ""}`}
                    style={{
                      "--i": idx,
                      "--door": door.color,
                      "--door-dk": door.colorDark,
                    }}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      delay: idx * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      type="button"
                      className="doorway"
                      onMouseEnter={() => {
                        if (!isMobile) {
                          setHoveredIdx(idx);
                          setCursorVisible(true);
                        }
                      }}
                      onMouseMove={handleDoorMouseMove}
                      onMouseLeave={() => setCursorVisible(false)}
                      onFocus={() => setHoveredIdx(idx)}
                      onBlur={() => setHoveredIdx(null)}
                      onClick={() => onOpenDoor(idx)}
                      aria-label={`Open the ${door.title} door`}
                    >
                      <span className="casing" />
                      <span className="opening">
                        <span className="room" />
                        <span className="spill" />
                        <motion.span
                          className="door"
                          animate={{ rotateY }}
                          transition={{ type: "spring", stiffness: 210, damping: 24 }}
                        >
                          <span className="door__flute" />
                          <span className="plate">{door.plate}</span>
                          <span className="handle">
                            <motion.span
                              className="handle__lever"
                              animate={{ rotate: isOn || isOpen ? -16 : 0 }}
                              transition={{ duration: 0.2 }}
                            />
                            <span className="handle__lock" />
                          </span>
                          <span className="door__shade" />
                        </motion.span>
                        <span className="sill" />
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Info panel: beside active door on desktop, pinned below door on mobile */}
            <div
              className={`dinfo ${isMobile || isFocused ? "on" : ""} dinfo--${infoSide}`}
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="dinfo__h">{current.title}</h3>
                  <p className="dinfo__t">{current.eyebrow}</p>
                  <ul className="dinfo__p">
                    {current.pills.map((pill) => (
                      <li key={pill}>{pill}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <p className="doors__dots" aria-hidden="true">
            {DOORS.map((door, idx) => (
              <button
                key={door.id}
                type="button"
                className={mobileIdx === idx ? "on" : ""}
                onClick={() => scrollToMobileDoor(idx)}
                aria-label={`Go to ${door.title} door`}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
