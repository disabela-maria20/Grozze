import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NEWS_ENABLED } from '@/shared/lib/features';
import { CatalogGate } from '@/entities/catalog';
import { ClientOnly } from '@/shared/ui';
import { ArticleApp } from '@/features/news';
import { getNewsForSeo, newsPageMetadata } from '@/entities/news';

/**
 * Rendered on the first visit and then served from cache, refreshed at most
 * every 5 minutes (the catalog API's own cache), instead of on every request.
 */
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

// Same article as /noticia/{slug}: the metadata points there (canonical)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}): Promise<Metadata> {
  if (!NEWS_ENABLED) return {};
  const { id } = await params;
  return newsPageMetadata(await getNewsForSeo(id), id);
}

// `[id]` is the article slug; `[slug]` keeps the distributor in the URL for the
// related-movie links. The article data itself comes from the API by slug.
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  if (!NEWS_ENABLED) notFound();
  const { slug, id } = await params;
  return (
    <ClientOnly>
      <CatalogGate>
        <ArticleApp slug={id} scope={slug} />
      </CatalogGate>
    </ClientOnly>
  );
}
