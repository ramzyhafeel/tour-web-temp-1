import { useToday } from '../../utils/useToday';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@ceylon/icons';
import { services } from '../../data/services';
import Draft from './Draft';
export default function ContactForm({ tour, feedback = false, quick = false }) {
  const [message, setMessage] = useState('');
  const today = useToday();
  const [error, setError] = useState('');
  function prepare(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (!values.Name.trim() || (!quick && !values.Message.trim()))
      return setError('Please fill in all required fields.');
    if (values.Arrival && values.Departure && values.Arrival > values.Departure)
      return setError('Departure must be on or after arrival.');
    if (!values.Email && !values.Phone.trim())
      return setError('Add an email address or phone number so we can reply.');
    setError('');
    setMessage(
      [
        'Hello Ceylon Holidays,',
        tour && 'Tour: ' + tour.name,
        ...Object.entries(values)
          .filter(([, v]) => v.trim())
          .map(([k, v]) => k + ': ' + v.trim()),
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
  return (
    <>
      <form method="dialog" hidden={!!message} onSubmit={prepare}>
        <div className="fields">
          <label className="full">
            Enquiry type
            <select name="Enquiry" defaultValue={feedback ? 'Trip feedback' : services[0][1]}>
              {services.map(([id, name]) => (
                <option key={id}>{name}</option>
              ))}
              <option>Trip feedback</option>
              <option>Other enquiry</option>
            </select>
          </label>
          <label>
            Your name *<input name="Name" autoComplete="name" required maxLength={80} />
          </label>
          <label>
            Country
            <input name="Country" autoComplete="country-name" maxLength={64} />
          </label>
          <p className="full">Add at least one way to reach you.</p>
          <label>
            Email
            <input type="email" name="Email" autoComplete="email" maxLength={120} />
          </label>
          <label>
            Phone or WhatsApp
            <input
              name="Phone"
              autoComplete="tel"
              type="tel"
              pattern="[+]?(?:[ ]*[0-9]){7,15}[ ]*"
              title="Include the country code and digits"
              maxLength={24}
            />
          </label>
          {!feedback && (
            <>
              <label>
                Arrival
                <input name="Arrival" type="date" min={today} />
              </label>
              <label>
                Departure
                <input name="Departure" type="date" min={today} />
              </label>
              <label>
                Travellers
                <input name="Travellers" type="number" min="1" max="99" defaultValue="2" />
              </label>
              <label>
                Places of interest
                <input name="Places" maxLength={150} />
              </label>
            </>
          )}
          <label className="full">
            {feedback ? 'Your feedback' : 'Message'}
            {!quick && ' *'}
            <textarea
              name="Message"
              required={!quick}
              maxLength={1000}
              rows={quick ? 2 : 4}
              defaultValue={
                tour ? 'I’m interested in ' + tour.name + '. Please send availability and a quote.' : ''
              }
            />
          </label>
        </div>
        <p className="form-note">
          * Required. Review before sharing. <Link to="/privacy-policy">Privacy policy</Link>
        </p>
        {error && <p role="alert">{error}</p>}
        <button className="btn">
          Review enquiry <ArrowRight />
        </button>
      </form>
      {message && <Draft message={message} edit={() => setMessage('')} />}
    </>
  );
}
