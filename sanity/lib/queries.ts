import { client } from './client';
import { categories } from '@/data/news';

export interface GalleryImage {
  url: string;
  caption: string;
  credit: string;
}

export interface RichTextSpan {
  _key?: string;
  _type: 'span';
  text?: string;
  marks?: string[];
}

export interface RichTextMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

export interface RichTextBlock {
  _key?: string;
  _type: 'block' | 'image';
  style?: string;
  listItem?: 'bullet' | 'number';
  children?: RichTextSpan[];
  markDefs?: RichTextMarkDef[];
  url?: string;
  caption?: string;
  credit?: string;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[];
  richBody: RichTextBlock[];
  gallery: GalleryImage[];
  category: string;
  categorySlug: string;
  image: string;
  imageCaption: string;
  author: string;
  location: string;
  publishedAt: string;
  publishedAtIso: string;
  isLead?: boolean;
  isBreaking?: boolean;
}

interface SanityGalleryRaw {
  url?: string;
  caption?: string;
  credit?: string;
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
  richBody?: RichTextBlock[];
  gallery?: SanityGalleryRaw[];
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

function getIsoDate(dateStr?: string): string {
  if (!dateStr) return new Date().toISOString();
  const date = new Date(dateStr);
  return isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function mapSanityNews(item: SanityNewsRaw): NewsItem {
  const paragraphs = item.body
    ? item.body
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const gallery: GalleryImage[] = Array.isArray(item.gallery)
    ? item.gallery
        .filter((img): img is SanityGalleryRaw & { url: string } => Boolean(img?.url))
        .map((img) => ({
          url: img.url,
          caption: img.caption || '',
          credit: img.credit || '',
        }))
    : [];

  const richBody: RichTextBlock[] = Array.isArray(item.richBody) ? item.richBody : [];
  const rawDate = item.publishedAt || item._createdAt;

  return {
    id: item._id,
    slug: item.slug || item._id,
    title: item.title || 'শিরোনামহীন সংবাদ',
    summary: item.summary || '',
    content: paragraphs.length > 0 ? paragraphs : [item.summary || ''],
    richBody,
    gallery,
    category: getCategoryName(item.category),
    categorySlug: item.category || 'national',
    image: item.image || FALLBACK_IMAGE,
    imageCaption: item.imageCaption || item.title || '',
    author: item.author || 'নিজস্ব প্রতিবেদক',
    location: item.location || 'ঢাকা',
    publishedAt: formatBanglaDate(rawDate),
    publishedAtIso: getIsoDate(rawDate),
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
  richBody[]{
    ...,
    _type == "image" => {
      _key,
      _type,
      "url": asset->url,
      caption,
      credit
    }
  },
  gallery[]{
    "url": asset->url,
    caption,
    credit
  },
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
