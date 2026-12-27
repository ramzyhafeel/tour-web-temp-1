import { useSearchParams } from 'react-router-dom';
import { site } from '../data/site';
import { getPackage } from '../data/packages';
import { createWhatsAppLink } from '../lib/whatsapp';
import ContactForm from '../components/contact/ContactForm';
import FAQAccordion from '../components/ui/FAQAccordion';
import PageHero from '../components/ui/PageHero';
export default function Contact() {
  const [query] = useSearchParams();
  const tour = getPackage(query.get('package'));
  const feedback = query.get('topic') === 'feedback';
  return (
    <>
      <PageHero
        title="Contact us"
        image="bentota"
        subtitle="Share a route you have in mind, ask about a transfer or tell us how your holiday went."
      />
      <section className="wrap block-space split contact">
        <div>
          <div className="kicker">Ceylon Holidays</div>
          <h2>Get in touch</h2>
          <p>{site.address || 'Sri Lanka'}</p>
          {site.email && (
            <a className="text-link" href={'mailto:' + site.email}>
              {site.email}
            </a>
          )}
          {site.phone && (
            <a className="text-link" href={'tel:' + site.phone.replaceAll(' ', '')}>
              {site.phone}
            </a>
          )}
          {site.whatsappNumber && (
            <a className="text-link" href={createWhatsAppLink()}>
              Chat on WhatsApp
            </a>
          )}
          {!site.whatsappNumber && !site.email && (
            <p>Email and WhatsApp details are pending. You can prepare and save your enquiry here.</p>
          )}
        </div>
        <div className="box">
          <h2>{feedback ? 'Trip feedback' : tour?.name || 'Your enquiry'}</h2>
          <ContactForm key={query.toString()} tour={tour} feedback={feedback} />
        </div>
      </section>
      <FAQAccordion />
    </>
  );
}
