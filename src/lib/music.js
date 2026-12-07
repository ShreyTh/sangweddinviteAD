export function createFilePlayer(src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = "auto";
  const volume = 0.6;
  let raf = 0;

  return {
    async play() {
      cancelAnimationFrame(raf);
      audio.volume = 0;
      await audio.play();
      // gentle fade-in where the browser allows it (iPhones ignore volume and simply play at full level)
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / 2000);
        audio.volume = k * volume;
        if (k < 1 && !audio.paused) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    },
    // stop at once: a fade-out relies on audio.volume, which iPhones don't let websites change
    pause() {
      cancelAnimationFrame(raf);
      audio.pause();
    },
  };
}
