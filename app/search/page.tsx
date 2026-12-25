import Link from 'next/link';
import { Search, Clock } from 'lucide-react';
import { searchNews } from '@/sanity/lib/queries';

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams;
  const results = await searchNews(q);

  return (
    <div className="bg-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="border-b border-gray-200 pb-5 mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Search className="w-6 h-6 text-red-600" />
            অনুসন্ধানের ফলাফল
          </h1>
          {q ? (
            <p className="mt-2 text-sm text-gray-600">
              “<span className="font-bold text-gray-900">{q}</span>” লিখে মোট{' '}
              <span className="font-bold text-red-600">
                {new Intl.NumberFormat('bn-BD').format(results.length)}
              </span>{' '}
              টি খবর পাওয়া গেছে।
            </p>
          ) : (
            <p className="mt-2 text-sm text-gray-500">
              খবর খুঁজতে ওপরের সার্চ বক্সে যেকোনো শব্দ লিখুন।
            </p>
          )}
        </div>

        {q && results.length === 0 ? (
          <div className="border border-gray-200 rounded-xl p-10 text-center">
            <p className="text-gray-600 font-medium">
              দুঃখিত, “{q}” সম্পর্কিত কোনো খবর পাওয়া যায়নি।
            </p>
            <Link
              href="/"
              className="inline-block mt-4 px-5 py-2 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              প্রচ্ছদে ফিরে যান
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {results.map((news) => (
              <article
                key={news.id}
                className="group border border-gray-100 rounded-xl p-4 hover:border-gray-300 transition-colors"
              >
                <Link
                  href={`/news/${news.slug}`}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                >
                  <div className="sm:col-span-4 aspect-[16/10] rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex items-center gap-2 text-xs mb-1.5">
                      <span className="font-semibold text-red-600">{news.category}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {news.publishedAt}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      {news.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{news.summary}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
