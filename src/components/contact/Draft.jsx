import { useState, useEffect, useRef } from 'react';
import { Copy, Download, Mail, FaWhatsapp } from '@ceylon/icons';
import { site } from '../../data/site';
import { createWhatsAppLink } from '../../lib/whatsapp';
export default function Draft({ message, edit }) {
  const [status, setStatus] = useState('');
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus();
  }, []);
  const live = site.whatsappNumber || site.email;
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Enquiry copied. Nothing has been sent.');
    } catch {
      setStatus('Clipboard unavailable. Select the text above or download your draft.');
    }
  }
  return (
    <section className="draft">
      <h2 tabIndex={-1} ref={heading}>
        Review your message
      </h2>
      <p role="status">
        {live
          ? 'Your draft is ready. Send it from your chosen app to complete the enquiry.'
          : 'Your draft is ready. Email and WhatsApp details are pending. Save a copy for now. Nothing has been sent.'}
      </p>
      <div className="message">{message}</div>
      <div className="actions">
        {site.whatsappNumber && (
          <a className="btn" target="_blank" rel="noopener noreferrer" href={createWhatsAppLink(message)}>
            <FaWhatsapp />
            Open WhatsApp
          </a>
        )}
        {site.email && (
          <a
            className="btn"
            href={
              'mailto:' + site.email + '?subject=Sri%20Lanka%20enquiry&body=' + encodeURIComponent(message)
            }
          >
            <Mail />
            Open email
          </a>
        )}
        <button type="button" className="text-link" onClick={copy}>
          <Copy />
          Copy
        </button>
        <a
          className="text-link"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(message)}
          download="ceylon-holidays-enquiry.txt"
          onClick={() => setStatus('Download requested. Nothing has been sent.')}
        >
          <Download />
          Download
        </a>
        <button type="button" className="text-link" onClick={edit}>
          Edit details
        </button>
      </div>
      <p role="status">{status}</p>
    </section>
  );
}
