import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Clock, MapPin, User } from 'lucide-react';
import LatestPopularTabs from '@/components/LatestPopularTabs';
import ShareButtons from '@/components/ShareButtons';
import { getAllNews, getNewsBySlug } from '@/sanity/lib/queries';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);

  if (!news) {
    return { title: 'খবর পাওয়া যায়নি | প্রতিবেদন২৪' };
  }

  return {
    title: `${news.title} | প্রতিবেদন২৪`,
    description: news.summary,
    openGraph: {
      title: news.title,
      description: news.summary,
      images: [news.image],
      type: 'article',
    },
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [news, allNews] = await Promise.all([getNewsBySlug(slug), getAllNews()]);

  if (!news) {
    notFound();
  }

  const relatedNews = allNews
    .filter((item) => item.id !== news.id && item.categorySlug === news.categorySlug)
    .concat(allNews.filter((item) => item.id !== news.id && item.categorySlug !== news.categorySlug))
    .slice(0, 3);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* ব্রেডক্রাম্ব */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-red-600 transition-colors">
            প্রচ্ছদ
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <Link
            href={`/category/${news.categorySlug}`}
            className="text-red-600 font-semibold hover:underline"
          >
            {news.category}
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* মূল খবর অংশ */}
          <article className="lg:col-span-8">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-snug">
              {news.title}
            </h1>

            {/* রিপোর্টার ও প্রকাশের সময় */}
            <div className="mt-4 pb-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-gray-800">
                  <User className="w-4 h-4 text-gray-400" />
                  {news.author}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {news.location}
                </span>
                <span className="inline-flex items-center gap-1 text-gray-500">
                  <Clock className="w-4 h-4 text-gray-400" />
                  প্রকাশ: {news.publishedAt}
                </span>
              </div>

              <ShareButtons title={news.title} />
            </div>

            {/* মূল ছবি ও ক্যাপশন */}
            <figure className="my-6">
              <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[16/9]">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {news.imageCaption && (
                <figcaption className="mt-2.5 text-sm text-gray-500 border-b border-gray-100 pb-2.5">
                  {news.imageCaption}
                </figcaption>
              )}
            </figure>

            {/* সারসংক্ষেপ হাইলাইট */}
            {news.summary && (
              <p className="text-lg sm:text-xl font-semibold text-gray-800 leading-relaxed bg-gray-50 border-l-4 border-red-600 p-4 rounded-r-lg mb-6">
                {news.summary}
              </p>
            )}

            {/* বিস্তারিত অনুচ্ছেদ */}
            <div className="space-y-5 text-[17px] sm:text-lg text-gray-800 leading-8">
              {news.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* নিচের শেয়ার বার */}
            <div className="mt-10 pt-5 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">বিষয়:</span>
                <Link
                  href={`/category/${news.categorySlug}`}
                  className="px-3 py-1 rounded-full bg-gray-100 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  {news.category}
                </Link>
              </div>
              <ShareButtons title={news.title} />
            </div>

            {/* সম্পর্কিত খবর */}
            {relatedNews.length > 0 && (
              <section className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 border-l-4 border-red-600 pl-3 mb-6">
                  আরও পড়ুন
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {relatedNews.map((item) => (
                    <Link
                      key={item.id}
                      href={`/news/${item.slug}`}
                      className="group block border border-gray-100 rounded-xl overflow-hidden hover:border-gray-300 transition-colors"
                    >
                      <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-3.5">
                        <span className="text-xs font-semibold text-red-600">
                          {item.category}
                        </span>
                        <h3 className="mt-1 text-[15px] font-bold text-gray-900 leading-snug group-hover:text-red-600 line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* ডান সাইডবার */}
          <div className="lg:col-span-4 space-y-6">
            <LatestPopularTabs
              latestNews={allNews.slice(0, 8)}
              popularNews={allNews.slice(0, 8)}
            />

            <div className="border border-dashed border-gray-300 bg-gray-50 rounded-xl h-64 flex flex-col items-center justify-center text-center p-4">
              <span className="text-xs uppercase tracking-widest text-gray-400">বিজ্ঞাপন</span>
              <p className="text-sm text-gray-500 mt-1">৩০০ × ২৫০ ব্যানার স্পেস</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
