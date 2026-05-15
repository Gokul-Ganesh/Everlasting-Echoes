import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
const bgm = "/audio/bgm.mp3";

const MusicToggle = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(bgm);
    audio.loop = true;
    audio.volume = 0.55;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "true");
    audioRef.current = audio;

    let unmuteHandlersAttached = false;
    const events = ["pointerdown", "touchstart", "click", "keydown", "scroll"] as const;

    const attachUnmuteHandlers = () => {
      if (unmuteHandlersAttached) return;
      unmuteHandlersAttached = true;
      const onInteract = async () => {
        try {
          audio.muted = false;
          audio.volume = 0.55;
          if (audio.paused) await audio.play();
          setPlaying(true);
        } catch {}
        events.forEach((e) => window.removeEventListener(e, onInteract));
      };
      events.forEach((e) =>
        window.addEventListener(e, onInteract, { once: true, passive: true } as AddEventListenerOptions)
      );
    };

    const tryPlay = async () => {
      // 1) Try regular autoplay
      try {
        await audio.play();
        setPlaying(true);
        return;
      } catch {}
      // 2) Try muted autoplay (allowed by most browsers), then unmute on first interaction
      try {
        audio.muted = true;
        await audio.play();
        setPlaying(true);
        attachUnmuteHandlers();
        return;
      } catch {
        // 3) Fully blocked — start on first interaction
        audio.muted = false;
        attachUnmuteHandlers();
      }
    };
    tryPlay();

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      className="fixed top-20 right-5 z-50 h-11 w-11 rounded-full bg-gold-deep text-ivory shadow-[var(--shadow-glow)] flex items-center justify-center hover:scale-110 transition-transform duration-300"
    >
      {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
    </button>
  );
};

export default MusicToggle;
