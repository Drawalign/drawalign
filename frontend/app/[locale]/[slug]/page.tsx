import type { Metadata } from "next";
import { draftMode } from "next/headers";

import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BlockRenderer } from "@/components/BlockRenderer";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { type Locale, localePrefix } from "@/lib/i18n-paths";
import { buildPageMetadata } from "@/lib/metadata";
import { getGlobal, getPageBySlug } from "@/lib/strapi";
import type { LocaleSlugPageProps } from "@/type";

export async function generateStaticParams() {
  // Generate for all locales — locale layout already handles per-locale
  return [];
}

export async function generateMetadata({
  params,
}: LocaleSlugPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const [page, global] = await Promise.all([
    getPageBySlug(slug, { locale }),
    getGlobal(locale),
  ]);
  if (!page) return {};

  const pageSeo = page.seo ?? {
    metaTitle: page.title,
    metaDescription: null,
    ogImage: null,
  };
  const pathname = `${localePrefix(locale as Locale)}/${slug}`;
  return buildPageMetadata(pageSeo, global?.seo, {
    pathname,
    locale: locale as Locale,
  });
}

export default async function PageBySlug({ params }: LocaleSlugPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const { isEnabled: isDraft } = await draftMode();
  const page = await getPageBySlug(slug, { draft: isDraft, locale });

  if (!page) notFound();

  return (
    <main>
      {isDraft && <PreviewBanner />}
      <BlockRenderer blocks={page.blocks ?? []} />
    </main>
  );
}
