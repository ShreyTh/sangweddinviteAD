export function createFilePlayer(src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = "auto";
  const volume = 0.6;
  let fade;

  // ramp volume smoothly instead of starting/stopping abruptly
  const fadeTo = (target, ms, done) => {
    clearInterval(fade);
    const step = (target - audio.volume) / (ms / 50);
    fade = setInterval(() => {
      const next = audio.volume + step;
      if ((step >= 0 && next >= target) || (step < 0 && next <= target)) {
        audio.volume = target;
        clearInterval(fade);
        done?.();
      } else audio.volume = next;
    }, 50);
  };

  return {
    async play() {
      audio.volume = 0;
      await audio.play();
      fadeTo(volume, 2000);
    },
    pause() {
      fadeTo(0, 500, () => audio.pause());
    },
  };
}
