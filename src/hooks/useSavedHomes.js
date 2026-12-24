import { useEffect, useState } from 'react';

const STORAGE_KEY = 'nestora:saved';

function readSavedHomes() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function useSavedHomes() {
  const [savedIds, setSavedIds] = useState(readSavedHomes);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // The page remains usable when browser storage is unavailable.
    }
  }, [savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
  };

  return { savedIds, toggleSaved };
}
