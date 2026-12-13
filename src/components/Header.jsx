import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";

export function Header({ timeLabel, dateLabel, onGo, onOpenDoor, onOpenMenu, onOpenContact }) {
  const { scrollY } = useScroll();
  const [stuck, setStuck] = useState(false);
  const [away, setAway] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setStuck(latest > 40);
    if (latest > 260 && latest > prev + 6) {
      setAway(true);
    } else if (latest < prev - 4 || latest < 120) {
      setAway(false);
    }
  });

  return (
    <motion.header
      className={`hdr ${stuck ? "stuck" : ""}`}
      animate={{
        y: away ? "-100%" : "0%",
        opacity: away ? 0 : 1,
      }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="shell hdr__in">
        <nav aria-label="Primary">
          <ul className="nav">
            <li>
              <button type="button" onClick={() => onGo("home")} aria-current="page">
                <span>Home</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenDoor(0)}>
                <span>Frontend</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenDoor(1)}>
                <span>Backend &amp; APIs</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenDoor(2)}>
                <span>Databases</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenDoor(3)}>
                <span>DevOps</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onGo("stack")}>
                <span>Skills &amp; Repos</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onGo("about")}>
                <span>About &amp; Focus</span>
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenContact}>
                <span>Connect</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="hdr__right">
          <div className="chip clock" aria-label="Local time">
            <span className="clock__lbl">Local time</span>
            <span className="clock__time tnum">{timeLabel}</span>
            <span className="clock__sep" aria-hidden="true">
              &bull;
            </span>
            <span className="clock__date">{dateLabel}</span>
          </div>

          <button
            type="button"
            className="chip menu-btn"
            onClick={onOpenMenu}
            aria-haspopup="dialog"
            aria-controls="navm"
            aria-label="Open menu"
          >
            <span>
              <Menu size={16} strokeWidth={2} aria-hidden="true" />
              <span className="word">Menu</span>
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
