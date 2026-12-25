import Link from 'next/link';
import { Camera, ChevronRight, Clock } from 'lucide-react';
import BreakingNews from '@/components/BreakingNews';
import LatestPopularTabs from '@/components/LatestPopularTabs';
import { photoGallery } from '@/data/news';
import { getAllNews } from '@/sanity/lib/queries';

export default async function HomePage() {
  const newsList = await getAllNews();

  if (newsList.length === 0) {
    return (
      <div className="bg-white max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">এখনো কোনো সংবাদ প্রকাশিত হয়নি</h1>
        <p className="mt-2 text-gray-600">
          অ্যাডমিন প্যানেল থেকে নতুন সংবাদ লিখে Publish করুন।
        </p>
        <Link
          href="/studio"
          className="inline-block mt-6 px-6 py-2.5 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
        >
          স্টুডিওতে যান
        </Link>
      </div>
    );
  }

  const leadNews = newsList.find((item) => item.isLead) || newsList[0];
  const remainingNews = newsList.filter((item) => item.id !== leadNews.id);
  const subLeads = remainingNews.slice(0, 4);
  const moreNews = remainingNews.slice(4, 10);
  const popularNews = [...newsList].slice(0, 8);
  const photoCategoryNews = newsList.filter((item) => item.categorySlug === 'photos').slice(0, 4);

  return (
    <div className="bg-white">
      <BreakingNews newsList={newsList} />

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-12">
        {/* সেকশন ১: মেইন লিড + সাব-লিড + সর্বশেষ/জনপ্রিয় */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6">
            <article className="group border-b border-gray-200 pb-6">
              <Link href={`/news/${leadNews.slug}`} className="block">
                <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[16/9] mb-4">
                  <img
                    src={leadNews.image}
                    alt={leadNews.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-red-600 mb-2">
                  <span>{leadNews.category}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500 font-normal flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {leadNews.publishedAt}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight group-hover:text-red-600 transition-colors">
                  {leadNews.title}
                </h1>
                <p className="mt-3 text-base text-gray-600 leading-relaxed">
                  {leadNews.summary}
                </p>
              </Link>
            </article>

            {subLeads.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {subLeads.map((news) => (
                  <article
                    key={news.id}
                    className="group flex flex-col border border-gray-100 rounded-xl overflow-hidden bg-white hover:border-gray-300 transition-colors"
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
                        <span className="text-xs font-semibold text-red-600">
                          {news.category}
                        </span>
                        <h2 className="mt-1 text-lg font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                          {news.title}
                        </h2>
                        <p className="mt-1.5 text-sm text-gray-600 line-clamp-2">
                          {news.summary}
                        </p>
                        <span className="mt-2.5 block text-xs text-gray-400">
                          {news.publishedAt}
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <LatestPopularTabs latestNews={newsList.slice(0, 8)} popularNews={popularNews} />

            <div className="border border-dashed border-gray-300 bg-gray-50 rounded-xl h-56 flex flex-col items-center justify-center text-center p-4">
              <span className="text-xs uppercase tracking-widest text-gray-400">বিজ্ঞাপন</span>
              <p className="text-sm text-gray-500 mt-1">৩০০ × ২৫০ ব্যানার স্পেস</p>
            </div>
          </div>
        </section>

        {/* সেকশন ২: আরও খবর */}
        {moreNews.length > 0 && (
          <section className="border-t border-gray-200 pt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
                দেশ ও জনপদ
              </h2>
              <Link
                href="/category/latest"
                className="inline-flex items-center text-sm font-semibold text-gray-600 hover:text-red-600"
              >
                সব খবর
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreNews.map((news) => (
                <article key={news.id} className="group border-b border-gray-100 pb-5">
                  <Link href={`/news/${news.slug}`} className="block">
                    <div className="aspect-[16/10] rounded-lg overflow-hidden bg-gray-100 mb-3">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs mb-1.5">
                      <span className="font-semibold text-red-600">{news.category}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-400">{news.publishedAt}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-gray-600 line-clamp-2">
                      {news.summary}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* সেকশন ৩: ছবিঘর */}
        <section className="border-t border-gray-200 pt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2 border-l-4 border-red-600 pl-3">
              <Camera className="w-5 h-5 text-red-600" />
              ছবিঘর
            </h2>
            <Link
              href="/category/photos"
              className="inline-flex items-center text-sm font-semibold text-gray-600 hover:text-red-600"
            >
              সব ছবি
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {photoCategoryNews.length > 0
              ? photoCategoryNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group rounded-xl overflow-hidden border border-gray-200 bg-white block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 right-2 bg-white/90 text-gray-800 p-1.5 rounded-full shadow-sm">
                        <Camera className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <h3 className="text-[15px] font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">ছবি: {item.author}</p>
                    </div>
                  </Link>
                ))
              : photoGallery.map((photo) => (
                  <figure
                    key={photo.id}
                    className="group rounded-xl overflow-hidden border border-gray-200 bg-white"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 right-2 bg-white/90 text-gray-800 p-1.5 rounded-full shadow-sm">
                        <Camera className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <figcaption className="p-3.5">
                      <h3 className="text-[15px] font-bold text-gray-900 leading-snug group-hover:text-red-600 transition-colors">
                        {photo.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">ছবি: {photo.credit}</p>
                    </figcaption>
                  </figure>
                ))}
          </div>
        </section>
      </div>
    </div>
  );
}
