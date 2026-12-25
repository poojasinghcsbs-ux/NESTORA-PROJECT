import { useCallback, useMemo, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { FeatureStrip, PopularLocations, SmartSearchPanel } from './components/Discovery';
import { FeaturedHomes } from './components/FeaturedHomes';
import { ClosingCta, Planning } from './components/Planning';
import { Footer } from './components/Footer';
import { ActionDialog } from './components/ActionDialog';
import { properties } from './data/properties';
import { locations } from './data/locations';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePageMotion } from './hooks/usePageMotion';
import { searchProperties } from './utils/search';

const emptyFilters = { query: '', city: '', budget: '', type: '' };
const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({
  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
});

export default function App() {
  const [filters, setFilters] = useState(emptyFilters);
  const [applied, setApplied] = useState({});
  const [mode, setMode] = useState('featured');
  const [dialog, setDialog] = useState(null);
  const [savedIds, setSavedIds] = useLocalStorage('nestora:saved', []);
  const [drafts, setDrafts] = useLocalStorage('nestora:drafts', []);
  const [profile, setProfile] = useLocalStorage('nestora:profile', '');
  const [, setVisits] = useLocalStorage('nestora:visits', []);
  usePageMotion();

  const allHomes = useMemo(() => [...properties, ...drafts], [drafts]);
  const homes = useMemo(() => {
    if (mode === 'saved') return allHomes.filter((home) => savedIds.includes(home.id));
    if (mode === 'search') return searchProperties(applied, allHomes);
    return mode === 'all' ? allHomes : properties.slice(0, 3);
  }, [allHomes, applied, mode, savedIds]);

  const search = (nextFilters) => {
    const next = { ...emptyFilters, ...nextFilters };
    setFilters(next);
    setApplied(next);
    setMode('search');
    scrollTo('properties');
  };
  const show = (nextMode = 'all') => { setMode(nextMode); setApplied({}); scrollTo('properties'); };
  const explore = (listingType = '') => listingType ? search({ listingType }) : show('all');
  const toggleSaved = (id) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const closeDialog = useCallback(() => setDialog(null), []);
  const createDraft = (form) => {
    const location = locations.find((item) => item.city === form.city);
    const draft = {
      ...form, id: 'draft-' + Date.now(), state: location?.state || '',
      price: Number(form.price), bedrooms: Number(form.bedrooms), area: Number(form.area), bathrooms: 1,
      image: import.meta.env.BASE_URL + 'reference/property-bhopal.png',
      amenities: [], description: 'A property draft saved in this browser.',
    };
    setDrafts((current) => [...current, draft]);
    closeDialog();
    show('all');
  };

  return <>
    <Navigation profile={profile} onExplore={() => show('all')} onInfo={(topic) => setDialog({ type: 'info', topic })}
      onLogin={() => setDialog({ type: 'login' })} onList={() => setDialog({ type: 'list' })} />
    <main>
      <Hero filters={filters} onChange={setFilters} onSearch={search} />
      <FeatureStrip />
      <FeaturedHomes homes={homes} savedIds={savedIds} mode={mode} onSave={toggleSaved}
        onView={(home) => setDialog({ type: 'property', home })} onShowAll={() => show('all')}
        onReset={() => show('featured')} onSaved={() => show('saved')} />
      <SmartSearchPanel onSearch={search} onView={(home) => setDialog({ type: 'property', home })} />
      <PopularLocations onLocation={(city) => city ? search({ city }) : show('all')} />
      <Planning onCompare={() => setDialog({ type: 'compare' })} onEmi={() => setDialog({ type: 'emi' })}
        onVisit={() => setDialog({ type: 'visit' })} />
      <ClosingCta onExplore={() => show('all')} />
    </main>
    <Footer onExplore={explore} onInfo={(topic) => setDialog({ type: 'info', topic })} />
    {dialog && <ActionDialog dialog={dialog} onClose={closeDialog} homes={allHomes} savedIds={savedIds} onSave={toggleSaved}
      profile={profile} onProfile={setProfile} onCreate={createDraft} onOpen={setDialog}
      onVisit={(visit) => setVisits((current) => [{ ...visit, createdAt: new Date().toISOString() }, ...current])} />}
  </>;
}
