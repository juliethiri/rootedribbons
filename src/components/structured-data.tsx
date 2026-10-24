import { pageSchema, type SeoPage } from '@/lib/seo';

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function PageStructuredData({ page }: { page: SeoPage }) {
  return <StructuredData data={pageSchema(page)} />;
}
