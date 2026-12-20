// صفحه‌ی آغازین: سریع مخفی می‌شود تا صفحه سیاه/گیر کرده به نظر نرسد.
const MIN_VISIBLE_MS = 700;
const MAX_WAIT_MS = 1800;
const FADE = 400;
const HERO_DELAY = 120;

let resolveDone;
export const splashDone = new Promise((resolve) => {
  resolveDone = resolve;
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));

export function startSplash() {
  const splashElement = document.getElementById('splash');
  if (!splashElement) {
    resolveDone();
    return;
  }

  const hide = () => {
    if (!splashElement.isConnected) return;
    splashElement.classList.add('is-hidden');
    setTimeout(resolveDone, HERO_DELAY);
    setTimeout(() => splashElement.remove(), FADE + 100);
  };

  const ready = new Promise((resolve) => {
    if (document.readyState === 'complete' || document.readyState === 'interactive') resolve();
    else document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });
  const fonts = (document.fonts && document.fonts.ready) ? Promise.race([document.fonts.ready, wait(1200)]) : Promise.resolve();

  Promise.race([
    Promise.all([ready, fonts]).then(() => wait(MIN_VISIBLE_MS)),
    wait(MAX_WAIT_MS),
  ]).then(hide).catch(hide);
}
