import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { NewsItem } from '@/sanity/lib/queries';

interface CategoryNewsSectionProps {
  title: string;
  slug: string;
  newsList: NewsItem[];
  layout?: 'featured' | 'grid';
}

export default function CategoryNewsSection({
  title,
  slug,
  newsList,
  layout = 'featured',
}: CategoryNewsSectionProps) {
  if (newsList.length === 0) return null;

  const isSingle = newsList.length === 1;
  const useFeaturedLayout = layout === 'featured' && newsList.length >= 4;

  return (
    <section className="py-8 border-t border-gray-200">
      {/* বিভাগের শিরোনাম ও 'সব খবর' বাটন */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
          {title}
        </h2>
        <Link
          href={`/category/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
        >
          <span>আরও দেখুন</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* ১টি মাত্র খবর থাকলে ব্যালেন্সড হরাইজন্টাল কার্ড */}
      {isSingle ? (
        <article className="group border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors">
          <Link
            href={`/news/${newsList[0].slug}`}
            className="grid grid-cols-1 md:grid-cols-12 items-center"
          >
            <div className="md:col-span-5 aspect-[16/10] bg-gray-100 overflow-hidden">
              <img
                src={newsList[0].image}
                alt={newsList[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                <span className="font-semibold text-red-600">{newsList[0].category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {newsList[0].publishedAt}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors">
                {newsList[0].title}
              </h3>
              {newsList[0].summary && (
                <p className="mt-2.5 text-sm sm:text-base text-gray-600 line-clamp-3 leading-relaxed">
                  {newsList[0].summary}
                </p>
              )}
            </div>
          </Link>
        </article>
      ) : useFeaturedLayout ? (
        /* ৪টি বা তার বেশি খবর থাকলে ফিচার্ড (বামে বড় + ডানে তালিকা) লেআউট */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* বাম পাশে মূল খবর */}
          <article className="lg:col-span-6 group border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors flex flex-col">
            <Link href={`/news/${newsList[0].slug}`} className="flex flex-col h-full">
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                <img
                  src={newsList[0].image}
                  alt={newsList[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors">
                    {newsList[0].title}
                  </h3>
                  {newsList[0].summary && (
                    <p className="mt-2.5 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                      {newsList[0].summary}
                    </p>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{newsList[0].publishedAt}</span>
                </div>
              </div>
            </Link>
          </article>

          {/* ডান পাশে ৪টি সংক্ষিপ্ত খবর */}
          <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-gray-100 border border-gray-100 rounded-xl bg-white px-4">
            {newsList.slice(1, 5).map((item) => (
              <article key={item.id} className="py-3.5 first:pt-4 last:pb-4 group">
                <Link href={`/news/${item.slug}`} className="flex items-start gap-4">
                  <div className="w-28 sm:w-32 aspect-[16/10] rounded-lg bg-gray-100 overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] sm:text-base font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      {item.publishedAt}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* গ্রিড লেআউট (২–৩টি বা পর্যায়ক্রমিক বিভাগের জন্য) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.slice(0, 6).map((item) => (
            <article
              key={item.id}
              className="group border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors"
            >
              <Link href={`/news/${item.slug}`} className="block">
                <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{item.summary}</p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    {item.publishedAt}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
