import { showArrival } from './lib/arrival';
// Native links in the rendered document work immediately. Preserve a button
// activation if it lands while the interactive client is still downloading.
function start() {
  const root = document.getElementById('root');
  if (root.dataset.prerendered === '/') showArrival();
  let loading;
  let paint;
  const pending = [];
  function ready() {
    root.removeEventListener('click', capture, true);
    root.removeEventListener('pointerdown', load, true);
    root.removeEventListener('focusin', load, true);
    const buttons = pending.splice(0);
    queueMicrotask(() => {
      for (const button of buttons) {
        if (button.isConnected && !button.disabled) button.click();
      }
    });
  }
  function load() {
    paint?.disconnect();
    loading ??= import('./mount-app.jsx').then(({ mountApp }) => mountApp(ready));
  }
  function capture(event) {
    const button = event.target.closest?.('button:enabled');
    if (!button || button.closest('#arrival')) return;
    event.preventDefault();
    event.stopPropagation();
    pending.push(button);
    load();
  }
  if (!root.hasAttribute('data-prerendered')) {
    load();
    return;
  }
  root.addEventListener('click', capture, true);
  root.addEventListener('pointerdown', load, { capture: true, once: true });
  root.addEventListener('focusin', load, { capture: true, once: true });
  // Let the static page paint before competing for bandwidth with React.
  // Focus and pointer input always start hydration immediately.
  if (
    document.visibilityState === 'visible' &&
    window.PerformanceObserver?.supportedEntryTypes?.includes('paint')
  ) {
    paint = new PerformanceObserver(load);
    paint.observe({ type: 'paint', buffered: true });
    window.addEventListener('scroll', load, { once: true, passive: true });
  } else if (document.visibilityState === 'visible') {
    requestAnimationFrame(() => requestAnimationFrame(load));
  } else {
    load();
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
