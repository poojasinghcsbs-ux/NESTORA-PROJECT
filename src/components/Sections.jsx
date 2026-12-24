import { ArrowDown, ArrowRight, ArrowUpRight, Check, Heart, Search } from 'lucide-react';
import { EmiCalculator } from './EmiCalculator';

const steps = [
  { title: 'Say what you need', text: 'Try “a 2 bedroom place with a balcony in Bhopal under ₹60 lakh”.', icon: Search },
  { title: 'See the details clearly', text: 'Review price, space and listed amenities in one calm view.', icon: Check },
  { title: 'Make your next move', text: 'Save a favourite or get a simple monthly EMI estimate.', icon: ArrowUpRight },
];

export function ApproachSection() {
  return (
    <section className="how-section" id="why">
      <div className="how-inner container">
        <div className="how-copy">
          <p className="eyebrow">LESS SCROLLING, MORE CLARITY</p>
          <h2>A search that<br /><em>starts with you.</em></h2>
          <p>Finding a home should feel like moving forward. Begin with a neighbourhood, a budget, or a list of must-haves.</p>
          <a className="button button--dark" href="#homes">Start exploring <ArrowUpRight size={16} /></a>
        </div>
        <div className="how-steps">
          {steps.map(({ title, text, icon: Icon }, index) => (
            <div className="how-step reveal" key={title}>
              <span className="step-number">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
              <span className="step-icon"><Icon size={18} /></span>
            </div>
          ))}
        </div>
      </div>
      <div className="how-decoration" aria-hidden="true">N</div>
    </section>
  );
}

export function PlanningSection({ savedCount }) {
  return (
    <section className="section section--tools container" id="tools">
      <div className="section-heading reveal">
        <div><p className="eyebrow">GOOD DECISIONS NEED GOOD TOOLS</p><h2>Take the next step<br /><em>at your own pace.</em></h2></div>
        <p className="section-subcopy tool-intro">A quick estimate can help you think through a comfortable starting point.</p>
      </div>
      <div className="tools-grid">
        <div className="tool-card tool-card--emi reveal">
          <span className="tool-card__index">01 / PLAN</span><span className="tool-card__icon">₹</span>
          <h3>Get a feel for your EMI.</h3>
          <p>Adjust loan assumptions and see an estimated monthly repayment. The formula runs in the browser.</p>
          <a className="tool-card__link" href="#emi-calculator">Try the estimator below <ArrowDown size={15} /></a>
          <div className="tool-card__shape" aria-hidden="true">₹</div>
        </div>
        <div className="tool-card tool-card--compare reveal">
          <span className="tool-card__index">02 / SAVE</span><span className="tool-card__icon"><Heart size={19} /></span>
          <h3>Keep your favourites close.</h3>
          <p>Tap the heart on any home to save it on this device. Your saved count appears in the navbar.</p>
          <span className="tool-card__link">Your shortlist has {savedCount} {savedCount === 1 ? 'home' : 'homes'}</span>
          <div className="compare-mini" aria-hidden="true">
            <span><i /> Your shortlist <b>{savedCount} saved</b></span>
            <span><i /> Browser storage <b>Local demo</b></span>
          </div>
        </div>
      </div>
      <EmiCalculator />
    </section>
  );
}

export function ClosingCta({ onExplore }) {
  return (
    <section className="closing-cta">
      <div className="closing-cta__inner container reveal">
        <div><p className="eyebrow">YOUR NEXT CHAPTER STARTS SOMEWHERE</p><h2>Make room for<br /><em>what comes next.</em></h2></div>
        <a className="button button--light" href="#homes" onClick={onExplore}>Explore homes <ArrowRight size={16} /></a>
        <span className="closing-cta__mark" aria-hidden="true">N</span>
      </div>
    </section>
  );
}
