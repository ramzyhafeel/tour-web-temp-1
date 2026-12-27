import { useLayoutEffect } from 'react';
export default function Ready({ onReady }) {
  useLayoutEffect(onReady, [onReady]);
  return null;
}
