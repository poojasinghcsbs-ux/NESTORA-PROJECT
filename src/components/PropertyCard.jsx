import { Heart, MapPin } from 'lucide-react';
import { formatPrice } from '../data/properties';

export function PropertyCard({ home, saved, onSave, onView }) {
  return (
    <article className="property-card">
      <div className="property-card__photo">
        <button className="photo-open" onClick={() => onView(home)} aria-label={'View ' + home.title}>
          <img src={home.image} alt={home.title} />
        </button>
        <button className={saved ? 'heart-button is-saved' : 'heart-button'} onClick={() => onSave(home.id)}
          aria-label={saved ? 'Remove ' + home.title + ' from saved homes' : 'Save ' + home.title} aria-pressed={saved}>
          <Heart size={23} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <button className="property-card__details" onClick={() => onView(home)}>
        <span className="property-card__price"><strong>{formatPrice(home.price, home.listingType)}</strong><small>For {home.listingType}</small></span>
        <span className="property-card__facts">
          <span><MapPin size={12} fill="currentColor" /> {home.city}, {home.state}</span>
          <i /> <span>{home.bedrooms} BHK</span> <i /> <span>{home.area.toLocaleString('en-IN')} sq.ft.</span>
        </span>
      </button>
    </article>
  );
}
