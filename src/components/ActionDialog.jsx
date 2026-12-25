import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays, Check, Heart, MapPin, X } from 'lucide-react';
import { formatPrice } from '../data/properties';
import { locations } from '../data/locations';
import { calculateEmi } from '../utils/emi';

function DialogFrame({ title, onClose, children, wide = false }) {
  const closeRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [onClose]);
  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className={'dialog' + (wide ? ' dialog--wide' : '')} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-heading"><h2 id="dialog-title">{title}</h2>
          <button ref={closeRef} className="dialog-close" onClick={onClose} aria-label="Close dialog"><X size={19} /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

function PropertyDetails({ home, saved, onSave, onVisit }) {
  return <>
    <img className="dialog-property-image" src={home.image} alt={home.title} />
    <p className="dialog-muted"><MapPin size={15} /> {home.locality}, {home.city}, {home.state}</p>
    <p className="dialog-price">{formatPrice(home.price, home.listingType)}</p>
    <p>{home.description}</p>
    <div className="detail-chips"><span>{home.bedrooms} BHK</span><span>{home.bathrooms} baths</span><span>{home.area} sq.ft.</span><span>{home.propertyType}</span></div>
    <div className="detail-chips">{home.amenities.map((item) => <span key={item}><Check size={13} /> {item}</span>)}</div>
    <div className="dialog-actions">
      <button className="button-dark" onClick={onVisit}><CalendarDays size={16} /> Schedule a visit</button>
      <button className="button-outline" onClick={onSave}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save home'}</button>
    </div>
    <p className="dialog-muted">Illustrative listing. Confirm details and availability with an agent.</p>
  </>;
}

function ProfileForm({ profile, onProfile, onClose }) {
  const [name, setName] = useState('');
  if (profile) return <>
    <p>Welcome, {profile}. Your demo profile is stored in this browser.</p>
    <button className="button-outline" onClick={() => { onProfile(''); onClose(); }}>Sign out</button>
  </>;
  return <form className="dialog-form" onSubmit={(event) => { event.preventDefault(); onProfile(name.trim()); onClose(); }}>
    <p className="dialog-muted">Create a local demo profile to personalise this session.</p>
    <label>Display name<input required maxLength={40} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label>
    <button className="button-dark" type="submit">Continue <ArrowRight size={16} /></button>
  </form>;
}

function ListingForm({ onCreate }) {
  const [form, setForm] = useState({ title: '', city: 'Bhopal', locality: '', listingType: 'Sale', propertyType: 'Apartment', price: '', bedrooms: 2, area: '' });
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  return <form className="dialog-form" onSubmit={(event) => { event.preventDefault(); onCreate(form); }}>
    <p className="dialog-muted">Save a property draft on this device. Drafts appear in your local listing view.</p>
    <label>Property name<input name="title" required value={form.title} onChange={change} placeholder="e.g. Garden Residence" /></label>
    <div className="form-grid">
      <label>City<select name="city" value={form.city} onChange={change}>{locations.map(({ city }) => <option key={city}>{city}</option>)}</select></label>
      <label>Locality<input name="locality" required value={form.locality} onChange={change} placeholder="Neighbourhood" /></label>
      <label>Listing<select name="listingType" value={form.listingType} onChange={change}><option>Sale</option><option>Rent</option></select></label>
      <label>Property type<select name="propertyType" value={form.propertyType} onChange={change}>{['Apartment', 'Villa', 'House', 'Studio'].map((type) => <option key={type}>{type}</option>)}</select></label>
      <label>Price in ₹<input name="price" type="number" min="1" required value={form.price} onChange={change} /></label>
      <label>Bedrooms<input name="bedrooms" type="number" min="1" max="20" required value={form.bedrooms} onChange={change} /></label>
      <label>Area in sq.ft.<input name="area" type="number" min="1" required value={form.area} onChange={change} /></label>
    </div>
    <button className="button-dark" type="submit">Save local draft <ArrowRight size={16} /></button>
  </form>;
}

function Compare({ homes }) {
  const [selected, setSelected] = useState([]);
  const toggle = (id) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
  const choices = homes.filter((home) => selected.includes(home.id));
  return <>
    <p className="dialog-muted">Choose up to three properties to compare their listed facts.</p>
    <div className="compare-choices">
      {homes.map((home) => <label key={home.id}><input type="checkbox" checked={selected.includes(home.id)} disabled={selected.length === 3 && !selected.includes(home.id)} onChange={() => toggle(home.id)} /> {home.title}</label>)}
    </div>
    {choices.length > 0 && <div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>Details</th>{choices.map((home) => <th key={home.id}>{home.title}</th>)}</tr></thead>
      <tbody>{[
        ['Price', (home) => formatPrice(home.price, home.listingType)],
        ['Location', (home) => home.city],
        ['Bedrooms', (home) => home.bedrooms],
        ['Area', (home) => home.area + ' sq.ft.'],
      ].map(([label, value]) => <tr key={label}><th>{label}</th>{choices.map((home) => <td key={home.id}>{value(home)}</td>)}</tr>)}</tbody>
    </table></div>}
  </>;
}

function EmiForm() {
  const [loan, setLoan] = useState(45);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const emi = calculateEmi(loan, rate, years);
  return <div className="dialog-form">
    <p className="dialog-muted">Estimate a monthly payment using a fixed annual interest rate.</p>
    <div className="form-grid">
      <label>Loan amount (lakh)<input type="number" min="1" max="500" value={loan} onChange={(event) => setLoan(event.target.value)} /></label>
      <label>Annual rate (%)<input type="number" min="0" max="25" step="0.1" value={rate} onChange={(event) => setRate(event.target.value)} /></label>
      <label>Tenure (years)<input type="number" min="1" max="30" value={years} onChange={(event) => setYears(event.target.value)} /></label>
    </div>
    <div className="emi-result" aria-live="polite"><span>Estimated monthly EMI</span><strong>₹{Math.round(emi).toLocaleString('en-IN')}</strong></div>
    <p className="dialog-muted">For planning only. Actual rates, fees and eligibility depend on the lender.</p>
  </div>;
}

function VisitForm({ homes, initialHome, onVisit }) {
  const [homeId, setHomeId] = useState(initialHome?.id || homes[0]?.id || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('Morning');
  const [done, setDone] = useState(false);
  if (done) return <div className="emi-result"><Check size={20} /><strong>Visit reminder saved locally.</strong><span>No agent has been contacted.</span></div>;
  return <form className="dialog-form" onSubmit={(event) => { event.preventDefault(); onVisit({ homeId, date, time }); setDone(true); }}>
    <p className="dialog-muted">Save a visit reminder in this browser. This demo does not contact an agent.</p>
    <label>Property<select value={homeId} onChange={(event) => setHomeId(event.target.value)}>{homes.map((home) => <option key={home.id} value={home.id}>{home.title}</option>)}</select></label>
    <div className="form-grid">
      <label>Date<input type="date" required min={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => setDate(event.target.value)} /></label>
      <label>Time<select value={time} onChange={(event) => setTime(event.target.value)}><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
    </div>
    <button className="button-dark" type="submit">Save reminder <ArrowRight size={16} /></button>
  </form>;
}

const infoText = {
  'About NESTORA': 'NESTORA brings sample property discovery, shortlists and planning tools together in one responsive front page.',
  'How it works': 'Search by words or filters, open a property for details, save favourites and use the planning tools to compare homes or estimate EMI.',
  'Help Center': 'Use the search filters to find a home. Select a property card for details, or open the planning tools for comparison and EMI.',
  'Contact Us': 'This front-end demo has no contact service connected.',
  FAQs: 'Listings are illustrative. Saved homes, profile details and visit reminders remain in this browser.',
  'Privacy Policy': 'This demo stores favourites, local drafts, a display name and visit reminders in your browser. You can remove them by clearing this site’s storage.',
  'Terms of Service': 'This is a portfolio demonstration. Property information and EMI estimates are illustrative and require independent confirmation.',
  'Cookie Settings': 'This demo does not set tracking cookies. Browser storage is used for your local preferences.',
};

export function ActionDialog({ dialog, onClose, homes, savedIds, onSave, profile, onProfile, onCreate, onVisit, onOpen }) {
  const titles = { property: dialog.home?.title, login: 'Login', list: 'List a Property', compare: 'Compare Properties', emi: 'Estimate Your EMI', visit: 'Schedule a Visit', info: dialog.topic };
  return <DialogFrame title={titles[dialog.type]} onClose={onClose} wide={dialog.type === 'compare'}>
    {dialog.type === 'property' && <PropertyDetails home={dialog.home} saved={savedIds.includes(dialog.home.id)}
      onSave={() => onSave(dialog.home.id)} onVisit={() => onOpen({ type: 'visit', home: dialog.home })} />}
    {dialog.type === 'login' && <ProfileForm profile={profile} onProfile={onProfile} onClose={onClose} />}
    {dialog.type === 'list' && <ListingForm onCreate={onCreate} />}
    {dialog.type === 'compare' && <Compare homes={homes} />}
    {dialog.type === 'emi' && <EmiForm />}
    {dialog.type === 'visit' && <VisitForm homes={homes} initialHome={dialog.home} onVisit={onVisit} />}
    {dialog.type === 'info' && <p>{infoText[dialog.topic] || (dialog.topic === 'Careers' || dialog.topic === 'Blog' ? 'This section is planned for a future version.' : 'This social channel is planned for a future version.')}</p>}
  </DialogFrame>;
}
