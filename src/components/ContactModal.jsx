import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { ModalSheet } from "./templates/ModalSheet";
import { PillButton } from "./templates/PillButton";

export function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.githubUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formatted = `Hi ${PROFILE.shortName},\n\nFrom: ${name.trim()}\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setFeedback(`Message copied! Connect with ${PROFILE.shortName} on GitHub @${PROFILE.handle}.`);
    } catch {
      setFeedback(`Ready! Connect with ${PROFILE.shortName} on GitHub @${PROFILE.handle}.`);
    }
    setName("");
    setMessage("");
  };

  return (
    <ModalSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy="contactTitle"
      sheetClassName="contact-sheet"
    >
      <div className="room-sheet__bar">
        <span className="room-sheet__eyebrow">Connect With Me</span>
        <button
          type="button"
          className="icon-close"
          onClick={onClose}
          aria-label="Close contact dialog"
        >
          &times;
        </button>
      </div>

      <h2 className="contact-sheet__h" id="contactTitle">
        Let&apos;s build something together.
      </h2>
      <p className="contact-sheet__p">
        Feel free to explore my repositories and connect with me on GitHub, or prepare a quick
        message below.
      </p>

      <div className="contact-links">
        <a
          className="contact-link-card"
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            className="inv-dark"
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
            alt=""
            width="28"
            height="28"
          />
          <div>
            <strong>GitHub &mdash; @{PROFILE.handle}</strong>
            <span>Explore repositories &amp; source code</span>
          </div>
          <em>&#8599;</em>
        </a>

        <button type="button" className="contact-link-card" onClick={handleCopy}>
          <span style={{ fontSize: "1.2rem" }} aria-hidden="true">
            &#128279;
          </span>
          <div>
            <strong>Copy GitHub Profile URL</strong>
            <span>{copied ? "Copied to clipboard!" : PROFILE.githubUrl}</span>
          </div>
          <em>{copied ? "Done" : "Copy"}</em>
        </button>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          <span>Your Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex"
            required
          />
        </label>
        <label>
          <span>Project or Message</span>
          <textarea
            rows="3"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi Sumit, I'd love to collaborate on..."
            required
          />
        </label>
        <div className="contact-form__actions">
          <PillButton type="submit" variant="dark">
            Prepare Message
          </PillButton>
          {feedback && (
            <p className="contact-form__note" role="status">
              {feedback}
            </p>
          )}
        </div>
      </form>
    </ModalSheet>
  );
}
