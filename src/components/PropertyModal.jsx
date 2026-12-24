import { useEffect, useRef } from 'react';
import { ArrowRight, Check, MapPin, X } from 'lucide-react';
import { money } from '../data/properties';
import { PropertyFacts } from './PropertyCard';

export function PropertyModal({ property, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="property-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button ref={closeButton} className="icon-button modal-close" onClick={onClose} aria-label="Close property details">
          <X size={18} />
        </button>
        <img className="property-modal__image" src={property.image} alt={property.title} />
        <div className="property-modal__content">
          <p className="eyebrow">{property.listingType} · {property.propertyType}</p>
          <h2 id="modal-title">{property.title}</h2>
          <p className="property-location"><MapPin size={14} /> {property.locality}, {property.city}</p>
          <p className="property-modal__description">{property.description}</p>
          <PropertyFacts property={property} />
          <div className="modal-amenities">
            {property.amenities.map((item) => <span key={item}><Check size={13} /> {item}</span>)}
          </div>
          <div className="property-modal__bottom">
            <strong>
              {money(property.price, property.listingType)}
              <small>{property.listingType === 'Rent' ? ' / month' : ' asking price'}</small>
            </strong>
            <button className="button button--dark" onClick={onClose}>Back to homes <ArrowRight size={15} /></button>
          </div>
          <p className="demo-note">Sample listing. Confirm current price and availability before making a decision.</p>
        </div>
      </section>
    </div>
  );
}
