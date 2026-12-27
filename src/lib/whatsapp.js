import { site } from '../data/site';
export function createWhatsAppLink(message = 'Hello Ceylon Holidays, I’d like to plan a trip to Sri Lanka.') {
  return site.whatsappNumber
    ? 'https://wa.me/' + site.whatsappNumber + '?text=' + encodeURIComponent(message)
    : undefined;
}
