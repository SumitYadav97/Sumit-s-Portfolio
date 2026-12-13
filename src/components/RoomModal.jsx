import { AnimatePresence, motion } from "framer-motion";
import { DOORS, REPOSITORIES, SKILL_CATEGORIES } from "../data/portfolioData";
import { ModalSheet } from "./templates/ModalSheet";
import { PillButton } from "./templates/PillButton";

export function RoomModal({ doorIndex, onClose, onChangeDoor }) {
  const isOpen = doorIndex !== null;
  const door = isOpen ? DOORS[doorIndex] : null;
  const skillGroup = door
    ? SKILL_CATEGORIES.find((cat) => cat.id === door.skillCategory)
    : null;
  const matchedRepos = door
    ? door.repoNames
        .map((name) => REPOSITORIES.find((r) => r.name === name))
        .filter(Boolean)
    : [];

  return (
    <ModalSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="roomTitle"
      sheetClassName="room-sheet"
    >
      {door && (
        <AnimatePresence mode="wait">
          <motion.div
            key={door.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="room-sheet__bar">
              <span className="room-sheet__eyebrow">{door.eyebrow}</span>
              <button
                type="button"
                className="icon-close"
                onClick={onClose}
                aria-label="Close room"
              >
                &times;
              </button>
            </div>

            <h2 className="room-sheet__title" id="roomTitle">
              {door.title}
            </h2>
            <p className="room-sheet__lead">{door.lead}</p>

            {skillGroup && (
              <div className="room-sheet__icons">
                {skillGroup.items.map((ic) => (
                  <span key={ic.name} className="room-chip">
                    <img
                      src={ic.src}
                      alt=""
                      className={ic.invertInDark ? "inv-dark" : ""}
                    />
                    {ic.name}
                  </span>
                ))}
              </div>
            )}

            <div className="room-sheet__split">
              <div>
                <h4>Core Capabilities</h4>
                <ul className="room-sheet__list">
                  {door.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Related Repositories</h4>
                <div className="room-sheet__repos">
                  {matchedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      className="room-repo"
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div>
                        <strong>{repo.name}</strong>
                        <small>{repo.lang} &middot; GitHub</small>
                      </div>
                      <span>&#8599;</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="room-sheet__foot">
              <PillButton
                variant="outline"
                onClick={() => onChangeDoor((doorIndex - 1 + DOORS.length) % DOORS.length)}
              >
                &larr; Previous Door
              </PillButton>
              <PillButton
                variant="dark"
                onClick={() => onChangeDoor((doorIndex + 1) % DOORS.length)}
              >
                Next Door &rarr;
              </PillButton>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </ModalSheet>
  );
}
