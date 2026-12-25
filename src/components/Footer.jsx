import { Instagram, Linkedin, X, Youtube } from 'lucide-react';
import { Brand } from './Navigation';

export function Footer({ onExplore, onInfo }) {
  const groups = [
    ['Explore', [['Buy Properties', () => onExplore('Sale')], ['Rent Properties', () => onExplore('Rent')], ['Popular Locations', () => document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' })]]],
    ['Company', [['About Us', () => onInfo('About NESTORA')], ['Careers', () => onInfo('Careers')], ['Blog', () => onInfo('Blog')]]],
    ['Support', [['Help Center', () => onInfo('Help Center')], ['Contact Us', () => onInfo('Contact Us')], ['FAQs', () => onInfo('FAQs')]]],
  ];
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main container">
        <div className="footer-brand"><Brand /><p>Smart Real Estate Discovery<br />Platform</p></div>
        {groups.map(([title, links]) => (
          <div className="footer-group" key={title}><strong>{title}</strong>
            {links.map(([label, action]) => <button key={label} onClick={action}>{label}</button>)}
          </div>
        ))}
        <div className="footer-social"><strong>Follow Us</strong><div>
          {[[Instagram, 'Instagram'], [Linkedin, 'LinkedIn'], [Youtube, 'YouTube'], [X, 'X']].map(([Icon, label]) => (
            <button key={label} onClick={() => onInfo(label)} aria-label={label}><Icon size={14} /></button>
          ))}
        </div></div>
      </div>
      <div className="footer-bottom"><div className="container">
        <span>© 2026 NESTORA. All rights reserved.</span>
        <div>{['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((label) => <button key={label} onClick={() => onInfo(label)}>{label}</button>)}</div>
      </div></div>
    </footer>
  );
}
