import { ArrowRight, Heart, X } from 'lucide-react';
import { PropertyCard } from './PropertyCard';

export function FeaturedHomes({ homes, savedIds, mode, onSave, onView, onShowAll, onReset, onSaved }) {
  return (
    <section className="featured-section container motion-section" id="properties">
      <div className="section-heading">
        <h2>{mode === 'saved' ? 'Your Saved Homes' : mode === 'search' ? 'Matching Properties' : 'Spaces worth discovering'}</h2>
        {mode === 'featured' ? (
          <div className="section-actions">
            {savedIds.length > 0 && <button className="section-link" onClick={onSaved}><Heart size={15} /> Saved ({savedIds.length})</button>}
            <button className="section-link" onClick={onShowAll}>View all properties <ArrowRight size={16} /></button>
          </div>
        ) : (
          <button className="section-link" onClick={onReset}>Back to featured <X size={15} /></button>
        )}
      </div>
      {mode === 'search' && <p className="results-note" role="status">{homes.length} sample {homes.length === 1 ? 'property' : 'properties'} found</p>}
      {homes.length ? (
        <div className="property-grid">
          {homes.map((home) => <PropertyCard key={home.id} home={home} saved={savedIds.includes(home.id)} onSave={onSave} onView={onView} />)}
        </div>
      ) : (
        <div className="empty-state">
          <Heart size={24} /><h3>{mode === 'saved' ? 'No saved homes yet' : 'No matching properties'}</h3>
          <p>{mode === 'saved' ? 'Use the heart on a property card to save it here.' : 'Try another location, budget or property type.'}</p>
          <button className="button-dark" onClick={onReset}>Explore featured homes <ArrowRight size={15} /></button>
        </div>
      )}
      {mode === 'all' && <button className="section-link saved-shortcut" onClick={onSaved}><Heart size={15} /> View saved homes</button>}
    </section>
  );
}
