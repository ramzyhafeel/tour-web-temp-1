import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from '@ceylon/icons';
import ContactForm from '../contact/ContactForm';
export default function PlanMyTripModal({ close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="quick"
      onCancel={close}
      aria-labelledby="quick-title"
      onClick={(event) => {
        if (event.target.closest('a[href^="/"]')) close();
      }}
    >
      <div className="flex justify-between items-center gap-3">
        <h2 id="quick-title">Plan your trip</h2>
        <button className="circle" aria-label="Close planner" onClick={close}>
          <X />
        </button>
      </div>
      <Link to="/customize-tour" className="text-link my-6">
        Open the detailed trip planner <ArrowRight />
      </Link>
      <ContactForm quick />
    </dialog>
  );
}
