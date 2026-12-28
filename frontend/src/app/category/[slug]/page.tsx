import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchProducts, fetchSettings } from '@/lib/api';
import { getCategoryBySlug, productMatchesCategory } from '@/lib/categories';
import { Header } from '@/components/Header';
import { ProductGrid } from '@/components/ProductGrid';
import { CategorySeoContent } from '@/components/CategorySeoContent';
import { FounderWhatsAppBar } from '@/components/FounderWhatsAppBar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { StructuredData } from '@/components/StructuredData';

export const dynamic = 'force-dynamic';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Category Not Found | Agápure Life',
      robots: { index: false, follow: false },
    };
  }

  const settings = await fetchSettings();
  const canonicalUrl = `https://agapurelife.com/category/${category.slug}`;

  return {
    metadataBase: new URL('https://agapurelife.com'),
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: canonicalUrl,
      siteName: settings.siteName || 'Agápure Life',
      images: [
        {
          url: settings.logo || '/logo.png',
          width: 1200,
          height: 630,
          alt: `${category.label} - Agápure Life`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: category.seoTitle,
      description: category.seoDescription,
      images: [settings.logo || '/logo.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const [products, settings] = await Promise.all([
    fetchProducts(),
    fetchSettings(),
  ]);

  const categoryProducts = products.filter((p) => productMatchesCategory(p, category.value));

  return (
    <>
      <StructuredData
        products={categoryProducts}
        settings={settings}
        category={category}
      />

      <div className="min-h-screen flex flex-col bg-[#FAF7F2] pb-14 md:pb-0">
        <Header settings={settings} />

        <main className="flex-1">
          <ProductGrid
            products={products}
            activeCategory={category.value}
            heading={{
              badge: category.badge,
              h2: category.h2,
              h1: category.h1,
              breadcrumb: category.label,
            }}
          />

          <CategorySeoContent category={category} />

          <FounderWhatsAppBar settings={settings} />
        </main>

        <Footer settings={settings} />
        <CartDrawer settings={settings} />
        <MobileBottomNav settings={settings} />
      </div>
    </>
  );
}
