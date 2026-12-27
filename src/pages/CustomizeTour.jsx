import { useToday } from '../utils/useToday';
import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@ceylon/icons';
import { getPackage } from '../data/packages';
import { hotels, services, vehicles } from '../data/services';
import { destinations } from '../data/destinations';
import PageHero from '../components/ui/PageHero';
import Draft from '../components/contact/Draft';

const interests = [
  'Culture',
  'Wildlife',
  'Beaches',
  'Tea country',
  'Train rides',
  'Ayurveda',
  'Adventure',
  'Cooking',
  'Photography',
  'Honeymoon',
  'Family time',
  'Village walks',
];
const vehicleNames = ['Recommend a vehicle', ...vehicles.map((v) => v[1])];
const stayNames = [
  'Recommend stays',
  ...hotels.map((h) => h[1]),
  'Mixed categories',
  'Eco retreat',
  'Already booked',
];

function Planner({ query }) {
  const tour = getPackage(query.get('package'));
  const place = destinations.find(
    (d) => d.name === query.get('destination') || d.slug === query.get('destination'),
  );
  const preferred = services.find((s) => s[0] === query.get('service')) || services[0];
  const [data, setData] = useState({
    Service: preferred[1],
    Places: place ? [place.name] : tour?.destinations.map((d) => d.name) || [],
    Vehicle: vehicles.find((v) => v[0] === query.get('vehicle'))?.[1] || vehicleNames[0],
    Accommodation: hotels.find((h) => h[0] === query.get('starTier'))?.[1] || stayNames[0],
    Adults: 2,
    Children: 0,
    Infants: 0,
    'Double rooms': 1,
    'Flexible dates': false,
  });
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  const heading = useRef(null);
  const service = services.find((s) => s[1] === data.Service);
  const airport = service[0] === 'airport-transfer';
  const hotel = service[0] === 'hotel-transfer';
  const driver = service[0] === 'vehicle-driver';
  const holiday = !airport && !hotel && !driver;
  const flexible = data['Flexible dates'];
  const stages = [
    'Choose a service',
    'Dates & route',
    'Travellers & transport',
    ...(holiday ? ['Stays & interests'] : []),
    'Contact details',
  ];
  const update = (name, value) => {
    setData((old) => ({ ...old, [name]: value }));
    setError('');
  };
  const today = useToday();
  function field(name, type = 'text', required = false, props = {}) {
    const common = {
      name,
      required,
      value: data[name] ?? '',
      onChange: (e) => update(name, e.target.value),
      ...props,
    };
    return (
      <label key={name}>
        {name}
        {required && ' *'}
        {Array.isArray(type) ? (
          <select {...common}>
            <option value="">Select</option>
            {type.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : type === 'textarea' ? (
          <textarea rows={3} maxLength={500} {...common} />
        ) : (
          <input
            type={type}
            maxLength={120}
            {...(type === 'number' ? { min: 0, max: 99 } : type === 'date' ? { min: today } : {})}
            {...common}
          />
        )}
      </label>
    );
  }
  function choices(name, options) {
    const selected = data[name] || [];
    return (
      <fieldset className="full">
        <legend>{name}</legend>
        <div className="choices">
          {options.map((o) => (
            <label key={o}>
              <input
                type="checkbox"
                name={name}
                value={o}
                checked={selected.includes(o)}
                onChange={(e) =>
                  update(name, e.target.checked ? [...selected, o] : selected.filter((n) => n !== o))
                }
              />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  function check(name) {
    return (
      <label className="tick full">
        <input
          type="checkbox"
          name={name}
          checked={!!data[name]}
          onChange={(e) => update(name, e.target.checked)}
        />
        {name}
      </label>
    );
  }
  function go(n) {
    setError('');
    setStep(n);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }
  function next(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const visible = [...form.elements].filter((input) => !input.closest('[hidden]'));
    const invalid = visible.find((input) => !input.checkValidity());
    if (invalid) {
      invalid.scrollIntoView({ block: 'center' });
      invalid.reportValidity();
      return;
    }
    const blank = visible.find((input) => input.required && !input.value.trim());
    if (blank) {
      blank.focus();
      setError('Please complete the required fields.');
      return;
    }
    if (step === 1 && !airport && !hotel && !flexible && data.End && data.Start && data.End < data.Start)
      return setError('Your end date must follow your start date.');
    if (step < stages.length - 1) {
      go(step + 1);
      return;
    }
    if (!data.Email && !data.Phone?.trim())
      return setError('Enter an email address or phone number for a reply.');
    // Read only fields shown for the selected service, including previous steps.
    const values = new FormData(form);
    const rows = [...new Set(values.keys())]
      .map((key) => [key, values.getAll(key).join(', ').trim()])
      .filter(([, v]) => v && v !== '0')
      .map(([key, v]) => key + ': ' + (v === 'on' ? 'Yes' : v));
    setDraft(
      [
        'Hello Ceylon Holidays,',
        'Please help me plan a trip to Sri Lanka.',
        tour && holiday && 'Suggested tour: ' + tour.name,
        ...rows,
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
  const duration = Math.round((Date.parse(data.End) - Date.parse(data.Start)) / 86400000);
  return (
    <div className="wrap plan block-space">
      <div className="box">
        {draft ? (
          <Draft
            message={draft}
            edit={() => {
              setDraft('');
              go(step);
            }}
          />
        ) : (
          <>
            <div className="kicker">
              Step {step + 1} of {stages.length}
            </div>
            <h2 key={step} ref={heading} tabIndex={-1}>
              {stages[step]}
            </h2>
            {tour && holiday && (
              <p>
                {tour.name} · {tour.days} days
              </p>
            )}
            {place && holiday && <p>Including {place.name}</p>}
            <progress value={step + 1} max={stages.length} aria-label="Trip planner progress" />
            <form noValidate onSubmit={next} method="dialog">
              <fieldset hidden={step !== 0} className="service-options">
                <legend className="sr-only">Service</legend>
                {services.map(([id, name, text]) => (
                  <label key={id}>
                    <input
                      type="radio"
                      name="Service"
                      value={name}
                      checked={data.Service === name}
                      onChange={() => update('Service', name)}
                    />
                    <span>
                      {name}
                      <small>{text}</small>
                    </span>
                  </label>
                ))}
              </fieldset>
              <div hidden={step !== 1} className="fields">
                {airport || hotel ? (
                  <>
                    {field('Transfer date', 'date', true)}
                    {field('Pickup time', 'time', true)}
                    {airport ? (
                      <>
                        {field('Direction', ['Airport to hotel', 'Hotel to airport'], true)}
                        {field('Airport', 'text', true, { placeholder: 'Airport name or code' })}
                        {field('Flight number')}
                        {field('Flight time', 'time')}
                        {field('Hotel and town', 'text', true)}
                      </>
                    ) : (
                      <>
                        {field('Pickup hotel and town', 'text', true)}
                        {field('Drop-off hotel and town', 'text', true)}
                        {field('Stops along the way', 'textarea', false, {
                          placeholder: 'One stop per line',
                        })}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {check('Flexible dates')}
                    {flexible ? (
                      <>
                        {field('Preferred month or season', 'text', true)}
                        {field('Approximate days', 'number', true, { min: 1, max: 365 })}
                      </>
                    ) : (
                      <>
                        {field('Start', 'date', true)}
                        {field('End', 'date', true, { min: data.Start > today ? data.Start : today })}
                        {duration >= 0 && (
                          <p className="full">
                            {duration + 1} days · {duration} nights
                          </p>
                        )}
                      </>
                    )}
                    {driver ? (
                      <>
                        {field('Pickup location', 'text', true)}
                        {field('Drop-off location', 'text', true)}
                        {field('Planned stops', 'textarea')}
                        {field('Driver language')}
                      </>
                    ) : (
                      <>
                        {field('Arrival airport')}
                        {field('Departure airport')}
                        {field('Arrival flight')}
                        {field('Departure flight')}
                        {field('Arrival time', 'time')}
                        {field('Departure time', 'time')}
                        {choices(
                          'Places',
                          destinations.map((d) => d.name),
                        )}
                        {field('Other destinations')}
                        {service[0] === 'custom-holiday' &&
                          choices('Services requested', [
                            'Airport transfers',
                            'Vehicle and driver',
                            'Hotels',
                            'Tour planning',
                            'Activities',
                            'Guide',
                            'Restaurant suggestions',
                          ])}
                      </>
                    )}
                  </>
                )}
              </div>
              <div hidden={step !== 2} className="fields">
                {field('Adults', 'number', true, { min: 1 })}
                {field('Children', 'number')}
                {field('Infants', 'number')}
                {Number(data.Children) > 0 && field('Children’s ages')}
                {field('Large bags', 'number')}
                {field('Small bags', 'number')}
                {field('Vehicle', vehicleNames)}
                {driver && field('Transmission', ['Manual', 'Automatic', 'Either'])}
                {check('Child seat requested')}
                {!airport && !hotel && (
                  <>
                    {field('Budget style', ['Budget', 'Mid-range', 'Premium', 'Luxury', 'Flexible'])}
                    {field('Currency', ['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'LKR', 'SGD', 'CHF'])}
                    {field('Total group budget', 'number', false, { min: 1, max: 999999999 })}
                  </>
                )}
              </div>
              {holiday && (
                <div hidden={step !== 3} className="fields">
                  {field('Accommodation', stayNames)}
                  {field('Meals', ['Breakfast', 'Half board', 'Full board', 'Flexible'])}
                  {['Double rooms', 'Twin rooms', 'Triple rooms', 'Family rooms'].map((n) =>
                    field(n, 'number'),
                  )}
                  {field('Travel pace', ['Relaxed', 'Balanced', 'Active'])}
                  {field('Dining preferences')}
                  {choices('Interests', interests)}
                </div>
              )}
              <div hidden={step !== stages.length - 1} className="fields">
                {field('Name', 'text', step === stages.length - 1, { autoComplete: 'name' })}
                {field('Country', 'text', false, { autoComplete: 'country-name' })}
                <p className="full">Provide an email address or phone number so we can reply.</p>
                {field('Email', 'email', false, { autoComplete: 'email' })}
                {field('Phone', 'tel', false, {
                  pattern: '[+]?(?:[ ]*[0-9]){7,15}[ ]*',
                  maxLength: 24,
                  title: 'Use 7 to 15 digits including your country code',
                  autoComplete: 'tel',
                })}
                {field('Access requirements')}
                {field('Additional requests', 'textarea')}
              </div>
              <p className="form-note">
                * Required. You can review your draft before sharing.{' '}
                <Link to="/privacy-policy">Privacy policy</Link>
              </p>
              {error && <p role="alert">{error}</p>}
              <div className="actions justify-between">
                {step > 0 && (
                  <button type="button" className="text-link" onClick={() => go(step - 1)}>
                    <ArrowLeft /> Back
                  </button>
                )}
                <button className="btn" type="submit">
                  {step === stages.length - 1 ? 'Review enquiry' : 'Continue'} <ArrowRight />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
export default function CustomizeTour() {
  const [query] = useSearchParams();
  return (
    <>
      <PageHero
        image="surf"
        title="Plan your trip"
        subtitle="Tell us what you have in mind for your Sri Lanka holiday."
      />
      <Planner key={query.toString()} query={query} />
    </>
  );
}
