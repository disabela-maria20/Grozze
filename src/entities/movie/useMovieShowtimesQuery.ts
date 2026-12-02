'use client';

import { useQuery } from '@tanstack/react-query';
import { registerCinemas } from '@/entities/cinema';
import { CATALOG_CACHE_SECONDS } from '@/shared/api';
import { getMovieShowtimes } from './api';

/**
 * Query options for a movie's nationwide sessions, shared by every screen
 * that asks for them, so one cache serves all.
 */
export function movieShowtimesQuery(movieId: string) {
  return {
    queryKey: ['catalog', 'showtimes', movieId],
    queryFn: async () => {
      const { rows, cinemas } = await getMovieShowtimes(movieId);
      registerCinemas(cinemas);
      return rows;
    },
    staleTime: CATALOG_CACHE_SECONDS * 1000,
  };
}

/** Upcoming sessions of one movie, nationwide (filter them by location). */
export function useMovieShowtimesQuery(movieId: string) {
  return useQuery(movieShowtimesQuery(movieId));
}
