import { ArrowRight } from "lucide-react";
import { DOORS, PROFILE } from "../data/portfolioData";

export function Footer({ timeLabel, year, onGo, onOpenDoor, onOpenContact }) {
  return (
    <div className="sfw">
      <footer className="sf" id="contact-footer" aria-labelledby="sfTitle">
        <div className="sf__in">
          <p className="sf__eye">
            <i />
            Available for new projects &amp; roles
          </p>
          <h2 className="sf__h" id="sfTitle">
            Need something built?<span>Let&apos;s make it happen.</span>
          </h2>
          <p className="sf__p">
            Feel free to explore my repositories on GitHub and connect with me! I build modern full
            stack web applications with React, Next.js, Python, FastAPI, and SQL.
          </p>
          <div className="sf__cta">
            <button type="button" className="sf__btn" onClick={onOpenContact}>
              Connect with me
              <b>
                <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
              </b>
            </button>
            <a
              className="sf__ghost"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile &#8599;
            </a>
          </div>

          <div className="sf__cols">
            <div>
              <h3>Doors</h3>
              <ul>
                {DOORS.map((door, idx) => (
                  <li key={door.id}>
                    <button type="button" onClick={() => onOpenDoor(idx)}>
                      {door.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Navigate</h3>
              <ul>
                <li>
                  <button type="button" onClick={() => onGo("home")}>
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onGo("works")}>
                    Behind the doors
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onGo("stack")}>
                    Skills &amp; Repos
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onGo("about")}>
                    About &amp; Focus
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3>Status</h3>
              <ul>
                <li>{PROFILE.role}</li>
                <li>GitHub: {PROFILE.handle}</li>
                <li>Local time {timeLabel}</li>
              </ul>
            </div>
          </div>

          <div className="sf__bot">
            <span>
              &copy; {year} {PROFILE.name}. {PROFILE.role}.
            </span>
            <span>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                github.com/{PROFILE.handle}
              </a>
            </span>
            <button type="button" onClick={() => onGo("home")}>
              Back to top &uarr;
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
