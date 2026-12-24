import { cityLoaders } from 'virtual:india-cities/loaders';

// One city at a time (split at build time from marketAreaData.js and cityNotes/, see vite.config.js).
const cache = {};
const pending = {};

export const loadIndiaCity = (slug) => {
  if (cache[slug] || !cityLoaders[slug]) return Promise.resolve(cache[slug] || null);
  return (pending[slug] ||= cityLoaders[slug]().then((m) => (cache[slug] = m.default)));
};

// Returns the city's data, or null for an unknown address; while it downloads, suspends the nearest <Suspense>.
export const getIndiaCity = (slug) => {
  if (cache[slug] || !cityLoaders[slug]) return cache[slug] || null;
  throw loadIndiaCity(slug);
};
