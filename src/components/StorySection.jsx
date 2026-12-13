import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { STORY_CHAPTERS } from "../data/portfolioData";
import { SectionShell } from "./templates/SectionShell";

export function StorySection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.35,
  });

  const dotTop = useTransform(smoothProgress, [0, 1], ["0%", "94%"]);
  const activeChapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];

  return (
    <SectionShell id="about" className="story" ariaLabelledBy="storyTitle">
      <div ref={sectionRef} className="story__track">
        <div className="shell story__stage">
          <div className="story__clock">
            <p className="eyebrow">About Me &amp; Current Focus</p>
            <h2 className="story__h" id="storyTitle">
              How I build &amp; where I&apos;m headed.
            </h2>

            <div className="story__yr" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeChapter.idx}
                  className="story__phase"
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeChapter.idx}
                </motion.span>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeChapter.when}
                className="story__when"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {activeChapter.when}
              </motion.p>
            </AnimatePresence>

            <div className="story__meter" aria-hidden="true">
              <RotateCcw className="story__rw" size={16} strokeWidth={1.8} />
              <span>{activeChapter.idx}</span>
              <span className="story__of">/ 0{STORY_CHAPTERS.length}</span>
              <i className="story__bar">
                <motion.b
                  animate={{ scaleX: (activeIdx + 1) / STORY_CHAPTERS.length }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                />
              </i>
            </div>
          </div>

          <div className="story__line">
            <span className="story__rail" aria-hidden="true" />
            <span className="story__ttrack" aria-hidden="true">
              <motion.span className="story__tail" style={{ scaleY: smoothProgress }} />
            </span>
            <span className="story__dtrack" aria-hidden="true">
              <motion.span className="story__dot" style={{ top: dotTop }} />
            </span>

            <ol className="story__list">
              {STORY_CHAPTERS.map((ch, idx) => (
                <motion.li
                  key={ch.idx}
                  className={`ch ${activeIdx === idx ? "active" : ""}`}
                  onViewportEnter={() => setActiveIdx(idx)}
                  viewport={{ amount: 0.55, margin: "-20% 0px -25% 0px" }}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6 }}
                >
                  <p className="ch__date">{ch.eyebrow}</p>
                  <h3 className="ch__t">{ch.title}</h3>
                  <p className="ch__org">{ch.org}</p>
                  <ul className="ch__b">
                    {ch.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
