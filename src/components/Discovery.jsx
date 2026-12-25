import { ArrowRight, BrainCircuit, Check, Gem, Headset, MapPin, Search, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { locations } from '../data/locations';
import { formatPrice } from '../data/properties';
import { searchProperties } from '../utils/search';

export function FeatureStrip() {
  const features = [
    [Gem, 'Curated Listings', 'Handpicked properties'],
    [BrainCircuit, 'Smarter Discovery', 'Search by preference'],
    [Headset, 'Expert Guidance', 'Explore planning tools'],
  ];
  return (
    <div className="feature-strip container">
      {features.map(([Icon, title, caption]) => (
        <div className="feature-item" key={title}><Icon size={27} strokeWidth={1.35} /><span><strong>{title}</strong><small>{caption}</small></span></div>
      ))}
    </div>
  );
}

export function SmartSearchPanel({ onSearch, onView }) {
  const [query, setQuery] = useState('3 BHK in Bhopal under ₹1 Cr with garden');
  const preview = searchProperties({ query })[0];
  return (
    <section className="smart-panel container" id="smart-search">
      <div className="smart-panel__copy">
        <h2>Your next home, found smarter.</h2>
        <p>Ask anything about your ideal home and let NESTORA search the sample listings for you.</p>
        <button className="button-dark" onClick={() => onSearch({ query })}>Try Smart Search <ArrowRight size={16} /></button>
      </div>
      <div className="smart-panel__demo">
        <form className="smart-demo-input" onSubmit={(event) => { event.preventDefault(); onSearch({ query }); }}>
          <Sparkles size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Smart search example" />
          <button aria-label="Search listings"><Send size={15} /></button>
        </form>
        {preview ? (
          <button className="smart-result" onClick={() => onView(preview)}>
            <img src={preview.image} alt="" />
            <span><strong><Check size={14} /> A matching home</strong><small>{preview.bedrooms} BHK · {formatPrice(preview.price, preview.listingType)} · {preview.city}</small></span>
            <ArrowRight size={17} />
          </button>
        ) : <p className="smart-no-match"><Search size={16} /> No sample listing matches this phrase yet.</p>}
      </div>
    </section>
  );
}

export function PopularLocations({ onLocation }) {
  return (
    <section className="locations-section container motion-section" id="locations">
      <div className="section-heading">
        <h2>Popular Locations</h2>
        <a href="#properties" onClick={() => onLocation('')}>Explore more locations <ArrowRight size={16} /></a>
      </div>
      <div className="locations-grid">
        {locations.map(({ city, image }) => (
          <button className="location-card" key={city} onClick={() => onLocation(city)}>
            <img src={image} alt={'Landmark in ' + city} />
            <span><MapPin size={17} fill="currentColor" /> {city}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
