import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { BackToTop } from "./components/BackToTop";
import { ContactModal } from "./components/ContactModal";
import { DoorsSection } from "./components/DoorsSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero"; 
import { HoloCardModal } from "./components/HoloCardModal";
import { MenuOverlay } from "./components/MenuOverlay";
import { PageLoader } from "./components/PageLoader";
import { PullCord } from "./components/PullCord";
import { RoomModal } from "./components/RoomModal";
import { StackSection } from "./components/StackSection";
import { StorySection } from "./components/StorySection";

function useLiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return {
    timeLabel: now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase(),
    dateLabel: now.toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" }),
    year: now.getFullYear(),
  };
}

export function App() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("sumit-theme") === "dark");
  const [activeDoorModal, setActiveDoorModal] = useState(null);
  const [holoOpen, setHoloOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const { timeLabel, dateLabel, year } = useLiveClock();

  useEffect(() => {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (isDark) {
      document.documentElement.setAttribute("data-mode", "dark");
      localStorage.setItem("sumit-theme", "dark");
      if (themeMeta) themeMeta.setAttribute("content", "#1A1818");
    } else {
      document.documentElement.removeAttribute("data-mode");
      localStorage.setItem("sumit-theme", "light");
      if (themeMeta) themeMeta.setAttribute("content", "#E8E4E0");
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !prefersReduced) {
      document.startViewTransition(() => setIsDark((prev) => !prev));
    } else {
      setIsDark((prev) => !prev);
    }
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    if (window.location.pathname.endsWith("/work")) {
      setTimeout(() => scrollToSection("works"), 150);
    }
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <PageLoader />

      <Header
        timeLabel={timeLabel}
        dateLabel={dateLabel}
        onGo={scrollToSection}
        onOpenDoor={setActiveDoorModal}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <PullCord isDark={isDark} onToggle={toggleTheme} />

      <main id="main">
        <Hero
          onGo={scrollToSection}
          onOpenContact={() => setContactOpen(true)}
          onOpenHolo={() => setHoloOpen(true)}
        />

        <DoorsSection
          activeDoorModal={activeDoorModal}
          onOpenDoor={setActiveDoorModal}
        />

        <StackSection />

        <StorySection />
      </main>

      <Footer
        timeLabel={timeLabel}
        year={year}
        onGo={scrollToSection}
        onOpenDoor={setActiveDoorModal}
        onOpenContact={() => setContactOpen(true)}
      />

      <BackToTop onGoTop={() => scrollToSection("home")} />

      <RoomModal
        doorIndex={activeDoorModal}
        onClose={() => setActiveDoorModal(null)}
        onChangeDoor={setActiveDoorModal}
      />

      <HoloCardModal isOpen={holoOpen} onClose={() => setHoloOpen(false)} />

      <MenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onGo={scrollToSection}
        onOpenDoor={setActiveDoorModal}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </MotionConfig>
  );
}

export default App;
