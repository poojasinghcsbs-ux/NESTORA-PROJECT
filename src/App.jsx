import { useCallback, useMemo, useState } from 'react';
import { Navbar } from './components/Navigation';
import { Hero } from './components/Hero';
import { FeaturedHomes } from './components/FeaturedHomes';
import { PropertyModal } from './components/PropertyModal';
import { ApproachSection, ClosingCta, PlanningSection } from './components/Sections';
import { Footer } from './components/Footer';
import { properties } from './data/properties';
import { usePageMotion } from './hooks/usePageMotion';
import { useSavedHomes } from './hooks/useSavedHomes';
import { searchHomes } from './utils/searchHomes';

export default function App() {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [mode, setMode] = useState('featured');
  const [showAll, setShowAll] = useState(false);
  const [activeProperty, setActiveProperty] = useState(null);
  const { savedIds, toggleSaved } = useSavedHomes();
  usePageMotion();

  const homes = useMemo(() => {
    if (mode === 'saved') return properties.filter((home) => savedIds.includes(home.id));
    if (mode === 'search') return searchHomes(submittedQuery);
    return showAll ? properties : properties.slice(0, 3);
  }, [mode, savedIds, showAll, submittedQuery]);

  const explore = () => {
    setMode('featured');
    setShowAll(false);
    setQuery('');
    setSubmittedQuery('');
  };
  const showSaved = () => {
    setMode('saved');
    setQuery('');
    setSubmittedQuery('');
  };
  const submitSearch = () => {
    setSubmittedQuery(query.trim());
    setMode('search');
    document.getElementById('homes')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };
  const closeProperty = useCallback(() => setActiveProperty(null), []);

  return (
    <>
      <Navbar savedCount={savedIds.length} onExplore={explore} onSaved={showSaved} />
      <main className="app-main">
        <Hero query={query} onQueryChange={setQuery} onSearch={submitSearch} />
        <FeaturedHomes
          homes={homes}
          savedIds={savedIds}
          mode={mode}
          query={submittedQuery}
          showAll={showAll}
          onToggleAll={() => setShowAll((current) => !current)}
          onReset={explore}
          onSave={toggleSaved}
          onView={setActiveProperty}
        />
        <ApproachSection />
        <PlanningSection savedCount={savedIds.length} />
        <ClosingCta onExplore={explore} />
      </main>
      <Footer onExplore={explore} />
      {activeProperty && <PropertyModal property={activeProperty} onClose={closeProperty} />}
    </>
  );
}
