import { useState } from 'react';
import { ArrowRight, Heart, Menu, X } from 'lucide-react';

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label="NESTORA home">
      <span className="brand-mark"><span /></span>
      <span>NESTORA</span>
    </a>
  );
}

export function Navbar({ savedCount, onExplore, onSaved }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const explore = () => { onExplore(); close(); };
  const saved = () => { onSaved(); close(); };

  return (
    <header className="site-header">
      <div className="nav-shell container">
        <Brand />
        <nav className={'main-nav' + (open ? ' is-open' : '')} aria-label="Main navigation">
          <a href="#homes" onClick={explore}>Explore homes</a>
          <a href="#why" onClick={close}>Our approach</a>
          <a href="#tools" onClick={close}>Plan ahead</a>
          <a href="#footer" onClick={close}>About</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-favorites" href="#homes" onClick={saved}>
            <Heart size={17} /><span>Saved</span>{savedCount > 0 && <b>{savedCount}</b>}
          </a>
          <a className="button button--small button--dark nav-cta" href="#homes" onClick={explore}>
            Find a home <ArrowRight size={15} />
          </a>
        </div>
        <button
          className="icon-button menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
