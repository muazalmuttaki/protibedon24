import Link from 'next/link';
import { NewsItem } from '@/sanity/lib/queries';

interface BreakingNewsProps {
  newsList: NewsItem[];
}

export default function BreakingNews({ newsList }: BreakingNewsProps) {
  const breakingItems = newsList.filter((item) => item.isBreaking);
  const displayItems = breakingItems.length > 0 ? breakingItems : newsList.slice(0, 5);

  if (displayItems.length === 0) return null;

  const tickerItems = [...displayItems, ...displayItems];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-3 overflow-hidden">
        <span className="shrink-0 inline-flex items-center gap-1.5 bg-red-600 text-white text-xs sm:text-sm font-semibold px-3 py-1 rounded">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          শিরোনাম
        </span>

        <div className="overflow-hidden flex-1 relative">
          <div className="animate-marquee flex items-center gap-8">
            {tickerItems.map((news, index) => (
              <Link
                key={`${news.id}-${index}`}
                href={`/news/${news.slug}`}
                className="text-sm sm:text-[15px] font-medium text-gray-800 hover:text-red-600 transition-colors whitespace-nowrap flex items-center gap-3"
              >
                <span>{news.title}</span>
                <span className="text-gray-300">•</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
