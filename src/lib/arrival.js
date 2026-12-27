const sessionKey = 'ceylon-welcome';
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)');

export function showArrival(replay = false) {
  const dialog = document.getElementById('arrival');
  const motion = reduced();
  if (!dialog?.showModal || dialog.open || motion.matches) return;
  if (!replay) {
    if (location.hash || window.scrollY > 0 || document.querySelector('dialog[open]')) return;
    try {
      if (sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, 'seen');
    } catch {
      /* Storage can be unavailable in a private browsing session. */
    }
  } else {
    document.getElementById('main')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  const listeners = new AbortController();
  const { signal } = listeners;
  const finish = () => dialog.close();
  const hold = dialog.querySelector('.land-now');
  let pressed = 0;
  function rate(value) {
    for (const animation of dialog.getAnimations({ subtree: true })) animation.updatePlaybackRate(value);
  }
  hold.addEventListener(
    'pointerdown',
    (e) => {
      pressed = performance.now();
      hold.setPointerCapture(e.pointerId);
      rate(4);
    },
    { signal },
  );
  hold.addEventListener('lostpointercapture', () => rate(1), { signal });
  hold.addEventListener(
    'click',
    (e) => {
      if (!e.detail || performance.now() - pressed < 250) finish();
    },
    { signal },
  );
  dialog.querySelector('.skip-flight').addEventListener('click', finish, { signal });
  dialog.addEventListener(
    'animationend',
    (event) => {
      if (event.animationName === 'land-in-ceylon') finish();
    },
    { signal },
  );
  motion.addEventListener('change', finish, { signal });
  const fallback = window.setTimeout(finish, 6800);
  dialog.addEventListener(
    'close',
    () => {
      window.clearTimeout(fallback);
      listeners.abort();
    },
    { once: true },
  );
  dialog.showModal();
}
