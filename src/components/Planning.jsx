import { ArrowRight, Calculator, CalendarDays, House, Scale } from 'lucide-react';

export function Planning({ onCompare, onEmi, onVisit }) {
  const tools = [
    [Scale, 'Compare Properties', 'Find the best match with ease.', onCompare],
    [Calculator, 'Estimate Your EMI', 'Plan your budget smartly.', onEmi],
    [CalendarDays, 'Schedule a Visit', 'Book a visit in just a few clicks.', onVisit],
  ];
  return (
    <section className="planning-section motion-section" id="tools">
      <div className="planning-photo" aria-hidden="true">
        <img src={import.meta.env.BASE_URL + 'reference/bedroom.png'} alt="" />
      </div>
      <div className="planning-content">
        <h2>A clearer way to choose</h2>
        <div className="planning-tools">
          {tools.map(([Icon, title, caption, action]) => (
            <button key={title} onClick={action}>
              <Icon size={28} strokeWidth={1.35} /><strong>{title}</strong><span>{caption}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({ onExplore }) {
  return (
    <section className="closing-cta container motion-section">
      <House className="closing-mark" size={85} strokeWidth={1.3} aria-hidden="true" />
      <div><h2>Ready to find your space?</h2><p>Explore premium properties, smart tools and a better way to search.</p></div>
      <button className="button-dark" onClick={onExplore}>Explore Properties <ArrowRight size={17} /></button>
    </section>
  );
}
