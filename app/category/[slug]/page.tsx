import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Clock } from 'lucide-react';
import LatestPopularTabs from '@/components/LatestPopularTabs';
import { categories } from '@/data/news';
import { getAllNews, getNewsByCategory } from '@/sanity/lib/queries';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return { title: 'বিভাগ পাওয়া যায়নি | প্রতিবেদন২৪' };
  }

  return {
    title: `${category.name} | প্রতিবেদন২৪`,
    description: `${category.name} বিভাগের সর্বশেষ সংবাদ ও বিশ্লেষণ।`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const currentCategory = categories.find((c) => c.slug === slug);

  if (!currentCategory) {
    notFound();
  }

  const [categoryNews, allNews] = await Promise.all([
    getNewsByCategory(slug),
    getAllNews(),
  ]);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* ব্রেডক্রাম্ব */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-red-600 transition-colors">
            প্রচ্ছদ
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <span className="text-red-600 font-semibold">{currentCategory.name}</span>
        </nav>

        {/* বিভাগের শিরোনাম */}
        <div className="border-b border-gray-200 pb-4 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
            {currentCategory.name}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* বাম পাশে বিভাগের খবর */}
          <div className="lg:col-span-8 space-y-8">
            {categoryNews.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {categoryNews.map((news) => (
                  <article
                    key={news.id}
                    className="group border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors"
                  >
                    <Link href={`/news/${news.slug}`} className="block">
                      <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 text-xs mb-1.5">
                          <span className="font-semibold text-red-600">{news.category}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {news.publishedAt}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                          {news.title}
                        </h2>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                          {news.summary}
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="border border-gray-200 rounded-xl p-10 text-center text-gray-500">
                এই বিভাগে এখনো কোনো খবর প্রকাশ করা হয়নি।
              </div>
            )}
          </div>

          {/* ডান সাইডবার */}
          <div className="lg:col-span-4 space-y-6">
            <LatestPopularTabs
              latestNews={allNews.slice(0, 8)}
              popularNews={allNews.slice(0, 8)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
