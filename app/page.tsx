import Link from 'next/link';
import { ArrowRight, Camera, Clock, User } from 'lucide-react';
import BreakingNews from '@/components/BreakingNews';
import LatestPopularTabs from '@/components/LatestPopularTabs';
import CategoryNewsSection from '@/components/CategoryNewsSection';
import { categories } from '@/data/news';
import { getAllNews } from '@/sanity/lib/queries';

export default async function HomePage() {
  const allNews = await getAllNews();

  if (allNews.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">প্রতিবেদন২৪-এ স্বাগতম</h1>
        <p className="mt-3 text-gray-600">
          এখনো কোনো সংবাদ প্রকাশিত হয়নি। অ্যাডমিন প্যানেল থেকে প্রথম খবরটি প্রকাশ করুন।
        </p>
        <Link
          href="/studio"
          className="mt-6 inline-block px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
        >
          স্টুডিওতে প্রবেশ করুন
        </Link>
      </div>
    );
  }

  // লিড ও শীর্ষ সংবাদ নির্বাচন
  const leadNews = allNews.find((item) => item.isLead) || allNews[0];
  const topSubNews = allNews.filter((item) => item.id !== leadNews.id).slice(0, 4);

  // বিভাগভিত্তিক নিউজ গ্রুপ করা (সর্বশেষ ও ছবিঘর বাদে)
  const categorySections = categories
    .filter((cat) => cat.slug !== 'latest' && cat.slug !== 'photos')
    .map((cat) => ({
      ...cat,
      news: allNews.filter((item) => item.categorySlug === cat.slug).slice(0, 5),
    }))
    .filter((cat) => cat.news.length > 0);

  // ছবিঘর বিভাগের খবর
  const photoNews = allNews.filter((item) => item.categorySlug === 'photos').slice(0, 4);

  return (
    <div className="bg-white">
      {/* ব্রেকিং নিউজ টিকার */}
      <BreakingNews newsList={allNews} />

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* শীর্ষ সংবাদ ও সর্বশেষ/সর্বাধিক পঠিত সাইডবার */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8">
          {/* বাম পাশে লিড ও ৪টি শীর্ষ খবর */}
          <div className="lg:col-span-8 space-y-6">
            {/* মূল লিড নিউজ */}
            <article className="group border border-gray-200 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors">
              <Link href={`/news/${leadNews.slug}`} className="block">
                <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden">
                  <img
                    src={leadNews.image}
                    alt={leadNews.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-2.5 py-1 rounded">
                    {leadNews.category}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors">
                    {leadNews.title}
                  </h1>
                  {leadNews.summary && (
                    <p className="mt-3 text-base text-gray-600 leading-relaxed line-clamp-3">
                      {leadNews.summary}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      {leadNews.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {leadNews.publishedAt}
                    </span>
                  </div>
                </div>
              </Link>
            </article>

            {/* লিডের নিচে ৪টি শীর্ষ খবর */}
            {topSubNews.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {topSubNews.map((item) => (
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
                        <div className="flex items-center gap-2 text-xs mb-1.5">
                          <span className="font-semibold text-red-600">{item.category}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-400">{item.publishedAt}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                          {item.title}
                        </h2>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* ডান সাইডবার */}
          <div className="lg:col-span-4 space-y-6">
            <LatestPopularTabs
              latestNews={allNews.slice(0, 8)}
              popularNews={allNews.slice(0, 8)}
            />

            <div className="border border-dashed border-gray-300 bg-gray-50 rounded-xl h-60 flex flex-col items-center justify-center text-center p-4">
              <span className="text-xs uppercase tracking-widest text-gray-400">বিজ্ঞাপন</span>
              <p className="text-sm text-gray-500 mt-1">৩০০ × ২৫০ ব্যানার স্পেস</p>
            </div>
          </div>
        </section>

        {/* বিভাগভিত্তিক স্বয়ংক্রিয় নিউজ ব্লকসমূহ */}
        {categorySections.map((section, index) => (
          <CategoryNewsSection
            key={section.slug}
            title={section.name}
            slug={section.slug}
            newsList={section.news}
            layout={index % 2 === 0 ? 'featured' : 'grid'}
          />
        ))}
      </div>

      {/* ছবিঘর বিশেষ গ্যালারি সেকশন (ছবিঘর বিভাগে খবর থাকলেই দেখাবে) */}
      {photoNews.length > 0 && (
        <section className="bg-gray-950 text-white py-12 mt-4">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2.5 border-l-4 border-red-600 pl-3">
                <Camera className="w-5 h-5 text-red-500" />
                <span>ছবিঘর</span>
              </h2>
              <Link
                href="/category/photos"
                className="inline-flex items-center gap-1 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
              >
                <span>সব ছবি দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {photoNews.map((item) => (
                <article
                  key={item.id}
                  className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-colors"
                >
                  <Link href={`/news/${item.slug}`} className="block">
                    <div className="aspect-[4/3] bg-gray-800 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-[15px] font-bold text-gray-100 leading-snug group-hover:text-red-400 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <span className="mt-2 block text-xs text-gray-400">{item.publishedAt}</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
