import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const blocks = [
  '.section-head',
  '.map-wrap',
  '.featured-heading',
  '.trip-tile',
  '.island-copy',
  '.island-stack',
  '.moments-head',
  '.grid-three > *',
  '.grid-four > *',
  '.story > *',
  '.tally',
  '.faq > div',
  '.detail > div > h2',
  '.detail > div > p',
  '.detail details',
  '.service',
  '.contact > div',
  '.plan > .box',
  '.reading section',
  '.callout .wrap',
  '.foot-grid > div',
].join(',');
const reduced = '(prefers-reduced-motion: reduce)';

// Animate only as elements enter view. Static HTML is always readable before
// hydration, without JS and when assistive technology moves focus directly.
export default function Motion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const media = matchMedia(reduced);
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const seen = new WeakSet();
    const animations = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (media.matches || target.matches(':focus-within') || boundingClientRect.top < 90) continue;
          const card = target.matches('.place,.tour,.trip-tile,.gallery button,.option');
          const delay = Math.min(order++, 4) * (card ? 78 : 48);
          // Observe the visible window of the counter, not its tall strip of digits.
          const digits = target.matches('.tally') && target.firstElementChild;
          const anim = digits
            ? digits.animate([{ transform: 'translateY(0)', offset: 0 }, { offset: 1 }], {
                duration: 1250,
                easing: 'steps(' + (digits.childElementCount - 1) + ')',
              })
            : target.animate(
                [
                  { opacity: 0, translate: '0 ' + (card ? '38px' : '24px'), scale: card ? '.966' : '1' },
                  { opacity: 1, translate: '0 0', scale: '1' },
                ],
                { duration: card ? 730 : 620, delay, fill: 'backwards', easing: 'cubic-bezier(.19,1,.29,1)' },
              );
          animations.set(target, anim);
          anim.onfinish = anim.oncancel = () => animations.delete(target);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -2% 0px' },
    );
    function watch(node) {
      if (seen.has(node)) return;
      seen.add(node);
      observer.observe(node);
    }
    function scan(node) {
      if (node.nodeType !== 1) return;
      if (node.matches(blocks)) watch(node);
      node.querySelectorAll(blocks).forEach(watch);
    }
    const root = document.getElementById('root');
    scan(root);
    const updates = new MutationObserver((changes) => {
      for (const record of changes) {
        record.addedNodes.forEach(scan);
        record.removedNodes.forEach((node) => {
          if (node.nodeType !== 1 || node.isConnected) return;
          observer.unobserve(node);
          node.querySelectorAll(blocks).forEach((el) => observer.unobserve(el));
        });
      }
    });
    updates.observe(root, { childList: true, subtree: true });
    const cancel = () => animations.forEach((animation) => animation.cancel());
    function focus(e) {
      for (const [node, anim] of animations) if (node.contains(e.target)) anim.cancel();
    }
    document.addEventListener('focusin', focus);
    media.addEventListener('change', cancel);
    return () => {
      cancel();
      updates.disconnect();
      observer.disconnect();
      media.removeEventListener('change', cancel);
      document.removeEventListener('focusin', focus);
    };
  }, [pathname]);
  return null;
}
