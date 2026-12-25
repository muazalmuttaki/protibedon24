'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, Flame } from 'lucide-react';
import { NewsItem } from '@/sanity/lib/queries';

interface Props {
  latestNews: NewsItem[];
  popularNews: NewsItem[];
}

export default function LatestPopularTabs({ latestNews, popularNews }: Props) {
  const [activeTab, setActiveTab] = useState<'latest' | 'popular'>('latest');
  const activeList = activeTab === 'latest' ? latestNews : popularNews;

  return (
    <aside className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col">
      <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50">
        <button
          onClick={() => setActiveTab('latest')}
          className={`flex items-center justify-center gap-1.5 py-3 text-sm font-bold transition-colors border-b-2 ${
            activeTab === 'latest'
              ? 'bg-white text-red-600 border-red-600'
              : 'text-gray-600 border-transparent hover:text-gray-900'
          }`}
        >
          <Clock className="w-4 h-4" />
          সর্বশেষ
        </button>
        <button
          onClick={() => setActiveTab('popular')}
          className={`flex items-center justify-center gap-1.5 py-3 text-sm font-bold transition-colors border-b-2 ${
            activeTab === 'popular'
              ? 'bg-white text-red-600 border-red-600'
              : 'text-gray-600 border-transparent hover:text-gray-900'
          }`}
        >
          <Flame className="w-4 h-4" />
          সর্বাধিক পঠিত
        </button>
      </div>

      {activeList.length === 0 ? (
        <div className="p-6 text-center text-sm text-gray-500">
          এখনো কোনো সংবাদ প্রকাশিত হয়নি।
        </div>
      ) : (
        <ul className="divide-y divide-gray-100 max-h-[470px] overflow-y-auto">
          {activeList.map((item, idx) => (
            <li key={item.id}>
              <Link
                href={`/news/${item.slug}`}
                className="flex items-start gap-3 p-3.5 hover:bg-gray-50 transition-colors group"
              >
                <span className="shrink-0 w-6 h-6 rounded-full bg-gray-100 text-gray-500 text-xs font-bold flex items-center justify-center mt-0.5 group-hover:bg-red-50 group-hover:text-red-600">
                  {new Intl.NumberFormat('bn-BD').format(idx + 1)}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold text-gray-800 leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="text-xs text-gray-400 mt-1 block">
                    {item.category} • {item.publishedAt}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
