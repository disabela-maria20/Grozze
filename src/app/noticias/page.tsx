import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NEWS_ENABLED } from '@/shared/lib/features';
import { pageMetadata } from '@/shared/lib/seo';
import { ClientOnly } from '@/shared/ui';
import { NewsListApp } from '@/features/news';

export const metadata: Metadata = pageMetadata({
  title: 'Notícias',
  path: '/noticias',
  description:
    'Notícias de cinema: estreias, bastidores, festivais e tudo o que vale saber antes da sua próxima sessão.',
});

export default function Page() {
  if (!NEWS_ENABLED) notFound();
  return (
    <ClientOnly>
      <NewsListApp />
    </ClientOnly>
  );
}
