import { client } from './client';
import { categories } from '@/data/news';

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[];
  category: string;
  categorySlug: string;
  image: string;
  imageCaption: string;
  author: string;
  location: string;
  publishedAt: string;
  isLead?: boolean;
  isBreaking?: boolean;
}

interface SanityNewsRaw {
  _id: string;
  title?: string;
  slug?: string;
  category?: string;
  image?: string;
  imageCaption?: string;
  summary?: string;
  body?: string;
  author?: string;
  location?: string;
  isLead?: boolean;
  isBreaking?: boolean;
  publishedAt?: string;
  _createdAt?: string;
}

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

function getCategoryName(slug?: string): string {
  const found = categories.find((c) => c.slug === slug);
  return found ? found.name : 'জাতীয়';
}

function formatBanglaDate(dateStr?: string): string {
  if (!dateStr) return 'এইমাত্র';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return 'এইমাত্র';

  return new Intl.DateTimeFormat('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function mapSanityNews(item: SanityNewsRaw): NewsItem {
  const paragraphs = item.body
    ? item.body
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return {
    id: item._id,
    slug: item.slug || item._id,
    title: item.title || 'শিরোনামহীন সংবাদ',
    summary: item.summary || '',
    content: paragraphs.length > 0 ? paragraphs : [item.summary || ''],
    category: getCategoryName(item.category),
    categorySlug: item.category || 'national',
    image: item.image || FALLBACK_IMAGE,
    imageCaption: item.imageCaption || item.title || '',
    author: item.author || 'নিজস্ব প্রতিবেদক',
    location: item.location || 'ঢাকা',
    publishedAt: formatBanglaDate(item.publishedAt || item._createdAt),
    isLead: Boolean(item.isLead),
    isBreaking: Boolean(item.isBreaking),
  };
}

const NEWS_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  category,
  "image": mainImage.asset->url,
  imageCaption,
  summary,
  body,
  author,
  location,
  isLead,
  isBreaking,
  publishedAt,
  _createdAt
}`;

export async function getAllNews(): Promise<NewsItem[]> {
  const query = `*[_type == "news" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) ${NEWS_FIELDS}`;
  const data = await client.fetch<SanityNewsRaw[]>(query, {}, { cache: 'no-store' });
  return data.map(mapSanityNews);
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const decodedSlug = decodeURIComponent(slug);
  const query = `*[_type == "news" && slug.current == $slug][0] ${NEWS_FIELDS}`;
  const data = await client.fetch<SanityNewsRaw | null>(
    query,
    { slug: decodedSlug },
    { cache: 'no-store' }
  );
  return data ? mapSanityNews(data) : null;
}

export async function getNewsByCategory(categorySlug: string): Promise<NewsItem[]> {
  if (categorySlug === 'latest') {
    return getAllNews();
  }
  const query = `*[_type == "news" && defined(slug.current) && category == $category] | order(coalesce(publishedAt, _createdAt) desc) ${NEWS_FIELDS}`;
  const data = await client.fetch<SanityNewsRaw[]>(
    query,
    { category: categorySlug },
    { cache: 'no-store' }
  );
  return data.map(mapSanityNews);
}

export async function searchNews(searchQuery: string): Promise<NewsItem[]> {
  const q = searchQuery.trim();
  if (!q) return [];
  const query = `*[_type == "news" && defined(slug.current) && (title match $term || summary match $term || body match $term)] | order(coalesce(publishedAt, _createdAt) desc) ${NEWS_FIELDS}`;
  const data = await client.fetch<SanityNewsRaw[]>(
    query,
    { term: `*${q}*` },
    { cache: 'no-store' }
  );
  return data.map(mapSanityNews);
}
