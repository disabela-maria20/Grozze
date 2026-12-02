'use client';

import { useQuery } from '@tanstack/react-query';
import {
  DEFAULT_CITY,
  cityIdOf,
  getCities,
  locationCity,
} from '@/entities/cinema';
import { useAppStore } from '@/shared/store';
import { getTopWeek } from './api';

/** The backend caches both for 24 hours; the browser keeps them an hour. */
const STALE_MS = 60 * 60 * 1000;

/**
 * The week's most watched movies in the user's city (São Paulo while no
 * city is picked). `data` is `null` when the city isn't in the catalog's
 * city list; its `movies` are empty when the city has no ranking this week.
 */
export function useTopWeek() {
  const location = useAppStore((s) => s.location);
  const place = locationCity(location) ?? DEFAULT_CITY;
  const cities = useQuery({
    queryKey: ['catalog', 'cities'],
    queryFn: getCities,
    staleTime: STALE_MS,
  });
  const cityId = cities.data ? cityIdOf(cities.data, place) : null;
  const top = useQuery({
    queryKey: ['catalog', 'top-week', cityId],
    queryFn: () => getTopWeek(cityId!),
    staleTime: STALE_MS,
    enabled: !!cityId,
  });
  return {
    data: cities.data && !cityId ? null : top.data,
    loading: cities.isPending || (!!cityId && top.isPending),
    /** The city the ranking is about (whether picked or the default). */
    place,
  };
}
