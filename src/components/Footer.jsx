import { ArrowRight } from 'lucide-react';
import { Brand } from './Navigation';

export function Footer({ onExplore }) {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main container">
        <div className="footer-brand-block"><Brand /><p>A more considered way to find a place that feels like yours.</p></div>
        <div className="footer-links">
          <span className="eyebrow">DISCOVER</span>
          <a href="#homes" onClick={onExplore}>Explore homes</a><a href="#why">Our approach</a><a href="#tools">Plan ahead</a>
        </div>
        <div className="footer-links"><span className="eyebrow">NESTORA</span><a href="#top">Back to top ↑</a><span>Demo project · Bhopal, India</span></div>
        <div className="footer-note">
          <span className="eyebrow">MADE FOR BETTER MOVES</span><p>Start with what matters to you. Explore from there.</p>
          <a href="#homes" className="footer-arrow" onClick={onExplore}>Find a home <ArrowRight size={15} /></a>
        </div>
      </div>
      <div className="footer-bottom container"><span>© 2026 NESTORA. Front-page demo with sample listings.</span><span>Property details and prices are illustrative.</span></div>
    </footer>
  );
}
