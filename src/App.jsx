import { useEffect, useRef, useState } from "react";
import DoorsIntro from "./components/DoorsIntro.jsx";
import Petals from "./components/Petals.jsx";
import Hero from "./components/Hero.jsx";
import Countdown from "./components/Countdown.jsx";
import Families from "./components/Families.jsx";
import Memories from "./components/Memories.jsx";
import Blessings from "./components/Blessings.jsx";
import Events from "./components/Events.jsx";
import Venue from "./components/Venue.jsx";
import MusicToggle from "./components/MusicToggle.jsx";
import Washes from "./components/Washes.jsx";
import { wedding } from "./config.js";
import { createFilePlayer } from "./lib/music.js";

export default function App() {
  const [opening, setOpening] = useState(false);
  const [introGone, setIntroGone] = useState(false);
  const [petals, setPetals] = useState(false);
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  const hasMusic = Boolean(wedding.music.src);
  const mainEvent = wedding.events.find((e) => e.main) || wedding.events[0];

  useEffect(() => {
    document.title = `${wedding.bride} & ${wedding.groom} · Wedding Invitation`;
  }, []);

  useEffect(() => {
    document.body.style.overflow = introGone ? "" : "hidden";
  }, [introGone]);

  const getPlayer = () => {
    if (!player.current) player.current = createFilePlayer(wedding.music.src);
    return player.current;
  };

  const startMusic = async () => {
    if (!hasMusic) return;
    try { await getPlayer().play(); setPlaying(true); } catch { setPlaying(false); }
  };

  const toggleMusic = () => {
    if (playing) { getPlayer().pause(); setPlaying(false); }
    else startMusic();
  };

  // pause when the guest switches apps or locks the phone; resume when they come back
  const resumeOnReturn = useRef(false);
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && playing) {
        getPlayer().pause();
        setPlaying(false);
        resumeOnReturn.current = true;
      } else if (!document.hidden && resumeOnReturn.current) {
        resumeOnReturn.current = false;
        startMusic();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const open = () => {
    if (opening) return;
    setOpening(true);
    startMusic(); // the tap counts as permission for the browser to play sound
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      setPetals(true);
      setTimeout(() => setPetals(false), 12000);
    }
    setTimeout(() => setIntroGone(true), reduced ? 500 : 3200);
  };

  return (
    <>
      {!introGone && <DoorsIntro opening={opening} onOpen={open} />}
      {petals && <Petals />}
      <main aria-hidden={!introGone}>
        <Washes />
        <Hero />
        <Countdown event={mainEvent} />
        <Families />
        <Memories />
        <Events />
        <Venue />
        <Blessings />
        <footer>
          <p className="footer-blessing">{wedding.blessing}</p>
          With love and blessings,
          <span className="sig">{wedding.signoff}</span>
          <small className="credit">Murti image © SwaminarayanGadi.com</small>
        </footer>
      </main>
      {introGone && hasMusic && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </>
  );
}
