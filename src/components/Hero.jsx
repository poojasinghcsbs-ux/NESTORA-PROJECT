import { ArrowRight, Building2, ChevronDown, MapPin, Search, Sparkles, Wallet } from 'lucide-react';
import { locations } from '../data/locations';
import { useHeroTextMotion } from '../hooks/useHeroTextMotion';

const heroImage = import.meta.env.BASE_URL + 'reference/hero-interior.png';

function FilterSelect({ label, icon: Icon, value, options, onChange }) {
  return (
    <label className="search-select">
      <Icon size={19} strokeWidth={1.8} />
      <span><strong>{label}</strong><span className="select-value">
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}>
          {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
        <ChevronDown size={13} />
      </span></span>
    </label>
  );
}

export function Hero({ filters, onChange, onSearch }) {
  const headingRef = useHeroTextMotion();
  const update = (key) => (value) => onChange({ ...filters, [key]: value });
  return (
    <section className="hero" id="home">
      <div className="hero-photo" aria-hidden="true"><img src={heroImage} alt="" /></div>
      <div className="hero-inner container">
        <div className="hero-copy">
          <h1 ref={headingRef}>Find a place<br />{' '}that feels like <span className="hero-home">home.</span></h1>
          <p>Discover, compare and explore the best properties<br className="desktop-break" /> with the power of smart search.</p>
        </div>
        <form className="hero-search" onSubmit={(event) => { event.preventDefault(); onSearch(filters); }}>
          <div className="search-label"><Sparkles size={15} /> Smart Search</div>
          <label className="search-text">
            <Search size={19} strokeWidth={1.8} />
            <input value={filters.query} onChange={(event) => update('query')(event.target.value)} placeholder="Describe your ideal home..." aria-label="Describe your ideal home" />
          </label>
          <FilterSelect label="Location" icon={MapPin} value={filters.city} onChange={update('city')}
            options={[[ '', 'Any Location' ], ...locations.map(({ city }) => [city, city])]} />
          <FilterSelect label="Budget" icon={Wallet} value={filters.budget} onChange={update('budget')}
            options={[[ '', 'Any Budget' ], ['under50', 'Under ₹50 L'], ['50to100', '₹50 L – ₹1 Cr'], ['over100', 'Above ₹1 Cr'], ['rent35', 'Rent under ₹35k']]} />
          <FilterSelect label="Property Type" icon={Building2} value={filters.type} onChange={update('type')}
            options={[[ '', 'Any' ], ...['Apartment', 'Villa', 'House', 'Studio'].map((type) => [type, type])]} />
          <button className="search-submit" type="submit">Find My Home <ArrowRight size={17} /></button>
        </form>
      </div>
    </section>
  );
}
