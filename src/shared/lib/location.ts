import type { LocationState } from './types';

/**
 * The location as shown to the user: "São Paulo - SP" when the state is
 * known, else just the label (city name). '' when none is set.
 */
export function locationLabel(location: LocationState): string {
  const city = location.city || location.label || '';
  if (!city) return '';
  return location.uf ? `${city} - ${location.uf.toUpperCase()}` : city;
}
