import { useState } from 'react';
import { ArrowRight, House, Menu, Sparkles, X } from 'lucide-react';

export function Brand() {
  return <a className="brand" href="#home" aria-label="NESTORA home"><House size={29} strokeWidth={1.65} /><span>NESTORA</span></a>;
}

export function Navigation({ onExplore, onInfo, onLogin, onList, profile }) {
  const [open, setOpen] = useState(false);
  const run = (action) => () => { setOpen(false); action?.(); };
  return (
    <>
      <div className="announcement"><Sparkles size={12} /> Find a space that fits your dreams with NESTORA <Sparkles size={12} /></div>
      <header className="site-header">
        <div className="nav-shell">
          <Brand />
          <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
            <a className="nav-home" href="#home" onClick={run()}>Home</a>
            <a href="#properties" onClick={run(onExplore)}>Explore Properties</a>
            <button onClick={run(() => onInfo('How it works'))}>How It Works</button>
            <button onClick={run(() => onInfo('About NESTORA'))}>About</button>
            <button className="nav-login" onClick={run(onLogin)}>{profile || 'Login'}</button>
            <button className="nav-list" onClick={run(onList)}>List a Property <ArrowRight size={15} /></button>
          </nav>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
    </>
  );
}
