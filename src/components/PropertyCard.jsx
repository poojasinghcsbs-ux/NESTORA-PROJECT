import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Ruler } from 'lucide-react';
import { money } from '../data/properties';

export function PropertyFacts({ property }) {
  return (
    <div className="property-facts">
      <span><BedDouble size={16} /> {property.bedrooms} beds</span>
      <span><Bath size={15} /> {property.bathrooms} baths</span>
      <span><Ruler size={15} /> {property.area.toLocaleString('en-IN')} sq ft</span>
    </div>
  );
}

export function PropertyCard({ property, saved, onSave, onView }) {
  return (
    <article className="property-card reveal">
      <div className="property-card__image-wrap">
        <button className="property-card__image-link" onClick={() => onView(property)} aria-label={'View details for ' + property.title}>
          <img className="property-card__image" src={property.image} alt={property.title + ' home'} loading="lazy" />
        </button>
        {property.badge && <span className="property-badge">{property.badge}</span>}
        <button
          className={'icon-button save-button' + (saved ? ' is-active' : '')}
          onClick={() => onSave(property.id)}
          aria-label={saved ? 'Remove from saved homes' : 'Save this home'}
          aria-pressed={saved}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="property-card__body">
        <div className="property-card__heading">
          <div>
            <p className="eyebrow property-card__type">{property.listingType} · {property.propertyType}</p>
            <button className="property-title-button" onClick={() => onView(property)}>{property.title}</button>
          </div>
          <span className="property-price">
            {money(property.price, property.listingType)}<small>{property.listingType === 'Rent' ? '' : ' asking'}</small>
          </span>
        </div>
        <p className="property-location"><MapPin size={14} /> {property.locality}, {property.city}</p>
        <PropertyFacts property={property} />
        <button className="card-link" onClick={() => onView(property)}>
          See what makes it special <ArrowUpRight size={15} />
        </button>
      </div>
    </article>
  );
}
