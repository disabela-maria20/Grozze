import type { Metadata } from 'next';
import { pageMetadata } from '@/shared/lib/seo';
import { CatalogGate } from '@/entities/catalog';
import { ClientOnly } from '@/shared/ui';
import { CalendarApp } from '@/features/movies';

export const metadata: Metadata = pageMetadata({
  title: 'Calendário de filmes',
  path: '/calendario',
  description:
    'Calendário de estreias nos cinemas: veja, mês a mês, os filmes que chegam às salas.',
});

export default function Page() {
  return (
    <ClientOnly>
      <CatalogGate>
        <CalendarApp />
      </CatalogGate>
    </ClientOnly>
  );
}
