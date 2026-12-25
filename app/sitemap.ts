import type { MetadataRoute } from 'next';
import { categories } from '@/data/news';
import { getAllNews } from '@/sanity/lib/queries';

export const dynamic = 'force-dynamic';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://protibedon24.vercel.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const allNews = await getAllNews();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE_URL}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const newsPages: MetadataRoute.Sitemap = allNews.map((item) => ({
    url: `${BASE_URL}/news/${encodeURIComponent(item.slug)}`,
    lastModified: new Date(item.publishedAtIso),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...newsPages];
}
