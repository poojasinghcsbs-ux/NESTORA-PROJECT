import { ArrowRight, ShieldCheck, X } from 'lucide-react';
import { PropertyCard } from './PropertyCard';

export function FeaturedHomes({ homes, savedIds, mode, query, showAll, onToggleAll, onReset, onSave, onView }) {
  const title = mode === 'saved' ? <>Your <em>saved homes.</em></>
    : mode === 'search' ? <>A few places that <em>fit your search.</em></>
      : <>Homes with <em>have a little more heart.</em></>;

  return (
    <section className="section section--featured container" id="homes">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A FEW PLACES TO BEGIN</p>
          <h2>{title}</h2>
          <p className="section-subcopy">
            {mode === 'saved' ? 'Your shortlist is saved in this browser.'
              : mode === 'search' ? 'Matched against the details in our sample listings.'
                : 'A thoughtful first look at spaces worth slowing down for.'}
          </p>
        </div>
        {mode === 'featured' ? (
          <button className="text-link" onClick={onToggleAll}>
            {showAll ? 'Show fewer homes' : 'Explore all homes'} <ArrowRight size={16} />
          </button>
        ) : (
          <button className="text-link" onClick={onReset}>All homes <X size={15} /></button>
        )}
      </div>
      {mode === 'search' && (
        <div className="search-result-line">
          <span><strong>{homes.length}</strong> {homes.length === 1 ? 'match' : 'matches'} for <b>“{query || 'all homes'}”</b></span>
          <span>Sample listing search</span>
        </div>
      )}
      {homes.length ? (
        <div className="property-grid">
          {homes.map((home) => (
            <PropertyCard key={home.id} property={home} saved={savedIds.includes(home.id)} onSave={onSave} onView={onView} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-state__mark">N</span>
          <h3>{mode === 'saved' ? 'Your shortlist is empty.' : 'No sample homes matched that search.'}</h3>
          <p>{mode === 'saved' ? 'Tap the heart on a home to save it here.' : 'Try an area, home type or detail such as “Bhopal”, “2 bed” or “balcony”.'}</p>
          <button className="button button--outline" onClick={onReset}>See all homes <ArrowRight size={15} /></button>
        </div>
      )}
      <div className="listing-disclaimer">
        <span><ShieldCheck size={15} /> Illustrative sample listings</span>
        <span>Prices and details are for demo purposes.</span>
      </div>
    </section>
  );
}
