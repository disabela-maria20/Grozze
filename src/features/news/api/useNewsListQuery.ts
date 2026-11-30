'use client';

import { grozzeNews } from '@/entities/news';
import { GROZZE_CONTENT_STALE_MS } from '@/shared/api';
import { NEWS_ENABLED } from '@/shared/lib/features';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

/**
 * Published articles, newest first. One page at a time (keeps the old one
 * while loading). Never fetched while the news areas are off.
 */
export function useNewsListQuery(page = 1, pageSize = 12) {
  return useQuery({
    queryKey: ['grozze', 'news', 'list', page, pageSize],
    staleTime: GROZZE_CONTENT_STALE_MS,
    queryFn: () => grozzeNews.list(page, pageSize),
    placeholderData: keepPreviousData,
    enabled: NEWS_ENABLED,
  });
}
