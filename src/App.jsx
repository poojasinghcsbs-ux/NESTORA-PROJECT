import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Bath, BedDouble, Check, Heart, MapPin, Menu, MoveRight, Ruler, Search, ShieldCheck, Sparkles, X, CircleArrowUpRight } from 'lucide-react';
import { money, properties } from './data/properties';

gsap.registerPlugin(ScrollTrigger);

const knownLocations = ['Arera Colony', 'Shahpura', 'MP Nagar', 'Kolar Road', 'Gulmohar Colony', 'Rohit Nagar', 'Shyamla Hills', 'Bhopal'];
const knownAmenities = ['parking', 'balcony', 'garden', 'furnished', 'lift', 'security', 'courtyard', 'terrace', 'pet friendly'];

function searchHomes(query) {
  const value = query.trim().toLowerCase();
  if (!value) return properties;
  const bedMatch = value.match(/\b(\d+)\s*(?:bhk|bed(?:room)?s?)\b/i);
  const budgetMatch = value.match(/(?:under|below|upto|up to|max(?:imum)?|less than)\s*(?:₹|rs\.?\s*)?([\d,.]+)\s*(crore|cr|lakh|lac|l)?/i);
  const location = knownLocations.find((item) => value.includes(item.toLowerCase()));
  const type = ['apartment', 'villa', 'house', 'studio'].find((item) => value.includes(item));
  const listingType = /\b(rent|rental|lease)\b/.test(value) ? 'Rent' : /\b(buy|sale|purchase)\b/.test(value) ? 'Buy' : '';
  const amenity = knownAmenities.find((item) => value.includes(item));
  let budget = 0;
  if (budgetMatch) {
    budget = Number(budgetMatch[1].replace(/,/g, ''));
    const unit = (budgetMatch[2] || '').toLowerCase();
    budget *= unit === 'crore' || unit === 'cr' ? 10000000 : unit ? 100000 : budget > 100000 ? 1 : 100000;
  }
  const hasStructuredIntent = Boolean(bedMatch || budgetMatch || location || type || listingType || amenity);
  return properties.filter((property) => {
    const searchable = [property.title, property.locality, property.city, property.propertyType, property.listingType, ...property.amenities].join(' ').toLowerCase();
    if (!hasStructuredIntent) return searchable.includes(value);
    if (location && !(property.locality + ' ' + property.city).toLowerCase().includes(location.toLowerCase())) return false;
    if (bedMatch && property.bedrooms < Number(bedMatch[1])) return false;
    if (budget && property.price > budget) return false;
    if (type && property.propertyType.toLowerCase() !== type) return false;
    if (listingType && property.listingType !== listingType) return false;
    if (amenity && !property.amenities.some((item) => item.toLowerCase().includes(amenity))) return false;
    return true;
  });
}

function Brand() {
  return <a className="brand" href="#top" aria-label="NESTORA home"><span className="brand-mark"><span /></span><span>NESTORA</span></a>;
}

function Navbar({ favoriteCount }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><div className="nav-shell container"><Brand /><nav className={'main-nav' + (open ? ' is-open' : '')} aria-label="Main navigation"><a href="#homes" onClick={close}>Explore homes</a><a href="#why" onClick={close}>Our approach</a><a href="#tools" onClick={close}>Plan ahead</a><a href="#footer" onClick={close}>About</a></nav><div className="nav-actions"><a className="nav-favorites" href="#homes" aria-label={favoriteCount + ' saved homes'}><Heart size={17} /><span>Saved</span>{favoriteCount > 0 && <b>{favoriteCount}</b>}</a><a className="button button--small button--dark nav-cta" href="#homes">Find a home <ArrowRight size={15} /></a></div><button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={20} /> : <Menu size={20} />}</button></div></header>;
}

function SearchBox({ value, onChange, onSubmit }) {
  return <form className="smart-search" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}><label className="smart-search__input-wrap"><Search className="smart-search__icon" size={19} /><input aria-label="Search by area or home requirements" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Try “2 bed home in Bhopal under ₹60 lakh”" /><span className="search-hint"><Sparkles size={13} /> Search by words</span></label><button type="submit" className="button button--dark">Find homes <ArrowUpRight size={16} /></button></form>;
}

function PropertyCard({ property, saved, onSave, onView }) {
  return <article className="property-card reveal"><div className="property-card__image-wrap"><button className="property-card__image-link" onClick={() => onView(property)} aria-label={'View details for ' + property.title}><img className="property-card__image" src={property.image} alt={property.title + ' home'} loading="lazy" /></button>{property.badge && <span className="property-badge">{property.badge}</span>}<button className={'icon-button save-button' + (saved ? ' is-active' : '')} onClick={() => onSave(property.id)} aria-label={saved ? 'Remove from saved homes' : 'Save this home'}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button></div><div className="property-card__body"><div className="property-card__heading"><div><p className="eyebrow property-card__type">{property.listingType} · {property.propertyType}</p><button className="property-title-button" onClick={() => onView(property)}>{property.title}</button></div><span className="property-price">{money(property.price, property.listingType)}<small>{property.listingType === 'Rent' ? '' : ' asking'}</small></span></div><p className="property-location"><MapPin size={14} /> {property.locality}, {property.city}</p><div className="property-facts"><span><BedDouble size={16} /> {property.bedrooms} beds</span><span><Bath size={15} /> {property.bathrooms} baths</span><span><Ruler size={15} /> {property.area.toLocaleString('en-IN')} sq ft</span></div><button className="card-link" onClick={() => onView(property)}>See what makes it special <ArrowUpRight size={15} /></button></div></article>;
}

function PropertyModal({ property, onClose }) {
  useEffect(() => {
    if (!property) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);
  if (!property) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="property-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="icon-button modal-close" onClick={onClose} aria-label="Close property details"><X size={18} /></button><img className="property-modal__image" src={property.image} alt={property.title} /><div className="property-modal__content"><p className="eyebrow">{property.listingType} · {property.propertyType}</p><h2 id="modal-title">{property.title}</h2><p className="property-location"><MapPin size={14} /> {property.locality}, {property.city}</p><p className="property-modal__description">{property.description}</p><div className="property-facts"><span><BedDouble size={16} /> {property.bedrooms} beds</span><span><Bath size={15} /> {property.bathrooms} baths</span><span><Ruler size={15} /> {property.area.toLocaleString('en-IN')} sq ft</span></div><div className="modal-amenities">{property.amenities.map((item) => <span key={item}><Check size={13} /> {item}</span>)}</div><div className="property-modal__bottom"><strong>{money(property.price, property.listingType)}<small>{property.listingType === 'Rent' ? ' / month' : ' asking price'}</small></strong><button className="button button--dark" onClick={onClose}>Back to homes <ArrowRight size={15} /></button></div><p className="demo-note">Sample listing. Confirm current price and availability before making a decision.</p></div></section></div>;
}

function EmiWidget() {
  const [loan, setLoan] = useState(45);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const principal = Math.max(0, Number(loan) || 0) * 100000;
  const months = Math.max(1, Number(years) || 1) * 12;
  const monthlyRate = Math.max(0, Number(rate) || 0) / 1200;
  const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  return <div className="emi-widget reveal"><div className="emi-widget__top"><div><p className="eyebrow">A SMALL STEP TOWARD A BIG DECISION</p><h3>Get a feel for your monthly EMI.</h3></div><span className="tool-icon"><span>₹</span></span></div><div className="emi-widget__fields"><label>Loan amount <span><input type="number" min="1" max="500" value={loan} onChange={(event) => setLoan(event.target.value)} /> lakh</span></label><label>Annual rate <span><input type="number" min="0" max="25" step="0.1" value={rate} onChange={(event) => setRate(event.target.value)} /> %</span></label><label>Tenure <span><input type="number" min="1" max="30" value={years} onChange={(event) => setYears(event.target.value)} /> years</span></label></div><div className="emi-widget__result"><span>Estimated monthly EMI<strong>₹{Math.round(emi || 0).toLocaleString('en-IN')}<small> / month</small></strong></span><span className="emi-result-line" /><span>For planning only<br /><small>Not a loan offer or approval</small></span></div></div>;
}

function HomePage() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nestora:saved') || '[]'); } catch { return []; }
  });
  const [activeProperty, setActiveProperty] = useState(null);
  const matches = useMemo(() => searched ? searchHomes(query) : properties, [searched, query]);
  const displayed = searched || showAll ? matches : matches.slice(0, 3);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((element, index) => gsap.fromTo(element, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, delay: Math.min(index * 0.04, 0.24), ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 91%', once: true } }));
      gsap.fromTo('.hero-copy', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.72, ease: 'power3.out' });
      gsap.fromTo('.hero-visual', { x: 18, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.82, delay: 0.12, ease: 'power3.out' });
    });
    return () => context.revert();
  }, []);

  const toggleSaved = (id) => setSaved((current) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem('nestora:saved', JSON.stringify(next));
    return next;
  });
  const submitSearch = () => { setSearched(true); setShowAll(true); document.getElementById('homes')?.scrollIntoView({ behavior: 'smooth' }); };
  const clearSearch = () => { setQuery(''); setSearched(false); setShowAll(false); };

  return <>
    <Navbar favoriteCount={saved.length} />
    <main>
      <section className="hero" id="top"><div className="hero-inner container"><div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A MORE CONSIDERED WAY HOME</p><h1>Find a place<br /><em>that feels like yours.</em></h1><p className="hero-lede">The right home is more than a search result. Tell us what matters, and explore spaces that make room for your life.</p><SearchBox value={query} onChange={setQuery} onSubmit={submitSearch} /><div className="hero-proof"><div className="avatar-stack"><span>A</span><span>M</span><span>R</span></div><span>Thoughtful homes, <strong>made easier to find.</strong></span><span className="proof-divider" /><span className="proof-rating">★★★★★ <small>curated for you</small></span></div></div><div className="hero-visual"><div className="hero-photo-frame"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=90" alt="Warm modern living room opening onto a green garden" /></div><div className="hero-image-caption"><span className="caption-mark"><span /></span><span><strong>Room to slow down.</strong><small>Shyamla Hills, Bhopal</small></span><span className="caption-arrow"><ArrowUpRight size={18} /></span></div><div className="hero-float-note"><span className="float-note-icon"><Sparkles size={16} /></span><span><strong>Search your way</strong><small>Simple words work beautifully</small></span></div><div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" /></div><div className="hero-side-note"><span>01</span> FIND YOUR PLACE <span className="hero-side-line" /></div></div><div className="hero-bottom container"><span>DESIGNED AROUND REAL LIFE</span><MoveRight size={18} /><span>BHOPAL · INDIA</span></div></section>

      <section className="section section--featured container" id="homes"><div className="section-heading reveal"><div><p className="eyebrow">A FEW PLACES TO BEGIN</p><h2>{searched ? 'A few places that ' : 'Homes with '}<em>{searched ? 'fit your search.' : 'have a little more heart.'}</em></h2><p className="section-subcopy">{searched ? 'Matched against the details in our sample listings.' : 'A thoughtful first look at spaces worth slowing down for.'}</p></div>{searched ? <button className="text-link" onClick={clearSearch}>Clear search <X size={15} /></button> : <button className="text-link" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer homes' : 'Explore all homes'} <ArrowRight size={16} /></button>}</div>{searched && <div className="search-result-line"><span><strong>{matches.length}</strong> {matches.length === 1 ? 'match' : 'matches'} for <b>“{query || 'all homes'}”</b></span><span>Sample listing search · no AI service connected</span></div>}{displayed.length > 0 ? <div className="property-grid">{displayed.map((property) => <PropertyCard key={property.id} property={property} saved={saved.includes(property.id)} onSave={toggleSaved} onView={setActiveProperty} />)}</div> : <div className="empty-state"><span className="empty-state__mark">N</span><h3>No sample homes matched that search.</h3><p>Try an area, home type or detail such as “Bhopal”, “2 bed” or “balcony”.</p><button className="button button--outline" onClick={clearSearch}>See all homes <ArrowRight size={15} /></button></div>}<div className="listing-disclaimer"><span><ShieldCheck size={15} /> Illustrative sample listings</span><span>Prices and details are for demo purposes.</span></div></section>

      <section className="how-section" id="why"><div className="how-inner container"><div className="how-copy reveal"><p className="eyebrow">LESS SCROLLING, MORE CLARITY</p><h2>A search that<br /><em>starts with you.</em></h2><p>Finding a home should feel like moving forward. Begin with a neighbourhood, a budget, or a list of must-haves.</p><a className="button button--dark" href="#homes">Start exploring <ArrowUpRight size={16} /></a></div><div className="how-steps"><div className="how-step reveal"><span className="step-number">01</span><div><h3>Say what you need</h3><p>Try “a 2 bedroom place with a balcony in Bhopal under ₹60 lakh”.</p></div><span className="step-icon"><Search size={18} /></span></div><div className="how-step reveal"><span className="step-number">02</span><div><h3>See the details clearly</h3><p>Review price, space and listed amenities in one calm view.</p></div><span className="step-icon"><Check size={18} /></span></div><div className="how-step reveal"><span className="step-number">03</span><div><h3>Make your next move</h3><p>Save a favourite or get a simple monthly EMI estimate.</p></div><span className="step-icon"><CircleArrowUpRight size={18} /></span></div></div></div><div className="how-decoration" aria-hidden="true">N</div></section>

      <section className="section section--tools container" id="tools"><div className="section-heading reveal"><div><p className="eyebrow">GOOD DECISIONS NEED GOOD TOOLS</p><h2>Take the next step<br /><em>at your own pace.</em></h2></div><p className="section-subcopy tool-intro">A quick estimate can help you think through a comfortable starting point.</p></div><div className="tools-grid"><div className="tool-card tool-card--emi reveal"><span className="tool-card__index">01 / PLAN</span><span className="tool-card__icon">₹</span><h3>Get a feel for your EMI.</h3><p>Adjust loan assumptions and see an estimated monthly repayment. The formula runs in the browser.</p><span className="tool-card__link">Try the estimator below <ArrowDown size={15} /></span><div className="tool-card__shape" aria-hidden="true">₹</div></div><div className="tool-card tool-card--compare reveal"><span className="tool-card__index">02 / SAVE</span><span className="tool-card__icon"><Heart size={19} /></span><h3>Keep your favourites close.</h3><p>Tap the heart on any home to save it on this device. Your saved count appears in the navbar.</p><span className="tool-card__link">Your shortlist: {saved.length} {saved.length === 1 ? 'home' : 'homes'} <ArrowUpRight size={15} /></span><div className="compare-mini"><span><i /> Your shortlist <b>{saved.length} saved</b></span><span><i /> Stored in this browser <b>Local demo</b></span></div></div></div><EmiWidget /></section>

      <section className="closing-cta"><div className="closing-cta__inner container reveal"><div><p className="eyebrow">YOUR NEXT CHAPTER STARTS SOMEWHERE</p><h2>Make room for<br /><em>what comes next.</em></h2></div><a className="button button--light" href="#homes">Explore homes <ArrowRight size={16} /></a><span className="closing-cta__mark" aria-hidden="true">N</span></div></section>
    </main>
    <footer className="site-footer" id="footer"><div className="footer-main container"><div className="footer-brand-block"><Brand /><p>A more considered way to find a place that feels like yours.</p></div><div className="footer-links"><span className="eyebrow">DISCOVER</span><a href="#homes">Explore homes</a><a href="#why">Our approach</a><a href="#tools">Plan ahead</a></div><div className="footer-links"><span className="eyebrow">NESTORA</span><a href="#top">Back to top ↑</a><span>Demo project · Bhopal, India</span></div><div className="footer-note"><span className="eyebrow">MADE FOR BETTER MOVES</span><p>Start with what matters to you. Explore from there.</p><a href="#homes" className="footer-arrow">Find a home <ArrowRight size={15} /></a></div></div><div className="footer-bottom container"><span>© 2026 NESTORA. Front-page demo with sample listings.</span><span>Property details and prices are illustrative.</span></div></footer>
    {activeProperty && <PropertyModal property={activeProperty} onClose={() => setActiveProperty(null)} />}
  </>;
}

export default function App() {
  return <HomePage />;
}
