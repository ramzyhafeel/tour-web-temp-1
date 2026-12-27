import { useSyncExternalStore } from 'react';
// Static HTML can outlive the build date. Use the current date in Sri Lanka after hydration.
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Colombo' });
function subscribe(refresh) {
  window.addEventListener('focus', refresh);
  return () => window.removeEventListener('focus', refresh);
}
export function useToday() {
  return useSyncExternalStore(subscribe, today, () => undefined);
}
