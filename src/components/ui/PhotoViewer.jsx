import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from '@ceylon/icons';
import { photos } from '../../data/gallery';
import Photo from './Photo';
export default function PhotoViewer({ items, index, setIndex }) {
  const dialog = useRef(null);
  const move = (by) => setIndex((i) => (i + by + items.length) % items.length);
  useEffect(() => {
    if (index !== null && !dialog.current.open) dialog.current.showModal();
  }, [index]);
  return (
    <dialog
      className="lightbox"
      aria-label="Photo viewer"
      ref={dialog}
      onClose={() => setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
    >
      <button className="circle" aria-label="Close photo" onClick={() => dialog.current.close()}>
        <X />
      </button>
      {index !== null && <Photo key={items[index]} name={items[index]} sizes="95vw" priority />}
      <div className="controls">
        <button className="circle" aria-label="Previous photo" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <p aria-live="polite">
          {index !== null && photos[items[index]]} · {index + 1} / {items.length}
        </p>
        <button className="circle" aria-label="Next photo" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
