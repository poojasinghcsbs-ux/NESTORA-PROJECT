import { ArrowUpRight, MoveRight, Search, Sparkles } from 'lucide-react';
import { findProperty } from '../data/properties';

export function Hero({ query, onQueryChange, onSearch }) {
  const submit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <section className="hero" id="top">
      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A MORE CONSIDERED WAY HOME</p>
          <h1>Find a place<br /><em>that feels like yours.</em></h1>
          <p className="hero-lede">
            The right home is more than a search result. Tell us what matters, and explore spaces that make room for your life.
          </p>
          <form className="smart-search" onSubmit={submit}>
            <label className="smart-search__input-wrap">
              <Search className="smart-search__icon" size={19} />
              <input
                aria-label="Search by area or home requirements"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Try “2 bed home in Bhopal under ₹60 lakh”"
              />
              <span className="search-hint"><Sparkles size={13} /> Search by words</span>
            </label>
            <button type="submit" className="button button--dark">Find homes <ArrowUpRight size={16} /></button>
          </form>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true"><span>N</span><span>H</span><span>B</span></div>
            <span>Explore sample homes in <strong>Bhopal.</strong></span>
            <span className="proof-divider" />
            <span className="proof-rating">NESTORA <small>property discovery</small></span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-frame">
            <img src={findProperty('nest-108').image} alt="Warm modern living room" />
          </div>
          <div className="hero-image-caption">
            <span className="caption-mark"><span /></span>
            <span><strong>Room to slow down.</strong><small>Featured sample home</small></span>
            <span className="caption-arrow"><ArrowUpRight size={18} /></span>
          </div>
          <div className="hero-float-note">
            <span className="float-note-icon"><Sparkles size={16} /></span>
            <span><strong>Search your way</strong><small>Simple words work beautifully</small></span>
          </div>
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
        </div>
        <div className="hero-side-note"><span>01</span> FIND YOUR PLACE <span className="hero-side-line" /></div>
      </div>
      <div className="hero-bottom container"><span>DESIGNED AROUND REAL LIFE</span><MoveRight size={18} /><span>BHOPAL · INDIA</span></div>
    </section>
  );
}
