import { NEWS_ENABLED } from '@/shared/lib/features';

export const NAV: [string, string][] = [
  ['inicio', 'Início'],
  ['filmes', 'Filmes'],
  ['cinemas', 'Cinemas'],
  ['em-breve', 'Em breve'],
  ...(NEWS_ENABLED ? [['noticias', 'Notícias'] as [string, string]] : []),
];
