'use client';

import { useState } from 'react';
import { BookOpen, Printer } from 'lucide-react';
import { NewsItem } from '@/sanity/lib/queries';

interface ArticleReaderProps {
  news: NewsItem;
}

const FONT_LEVELS = [
  {
    body: 'text-[15px] sm:text-base leading-7',
    summary: 'text-base sm:text-lg leading-7',
  },
  {
    body: 'text-[17px] sm:text-lg leading-8',
    summary: 'text-lg sm:text-xl leading-relaxed',
  },
  {
    body: 'text-[19px] sm:text-xl leading-9',
    summary: 'text-xl sm:text-2xl leading-relaxed',
  },
  {
    body: 'text-[21px] sm:text-2xl leading-10',
    summary: 'text-2xl leading-snug',
  },
];

function getReadingTimeBangla(summary: string, content: string[]): string {
  const fullText = [summary, ...content].join(' ').trim();
  const wordCount = fullText ? fullText.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.ceil(wordCount / 180));
  const banglaMinutes = new Intl.NumberFormat('bn-BD').format(minutes);
  return `${banglaMinutes} মিনিট`;
}

export default function ArticleReader({ news }: ArticleReaderProps) {
  const [fontLevel, setFontLevel] = useState(1);

  const currentFont = FONT_LEVELS[fontLevel];
  const readingTime = getReadingTimeBangla(news.summary, news.content);

  const decreaseFont = () => setFontLevel((prev) => Math.max(0, prev - 1));
  const resetFont = () => setFontLevel(1);
  const increaseFont = () => setFontLevel((prev) => Math.min(FONT_LEVELS.length - 1, prev + 1));

  return (
    <div>
      {/* পাঠক কন্ট্রোল বার (পঠন সময়, ফন্ট সাইজ ও প্রিন্ট) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 print:hidden">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-600 font-medium">
          <BookOpen className="w-4 h-4 text-red-600" />
          <span>পড়তে সময় লাগবে: {readingTime}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* ফন্ট সাইজ বাটন */}
          <div className="inline-flex items-center rounded-md border border-gray-300 bg-white overflow-hidden">
            <button
              type="button"
              onClick={decreaseFont}
              disabled={fontLevel === 0}
              title="ফন্ট ছোট করুন"
              className="px-2.5 py-1 text-xs sm:text-sm font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              অ-
            </button>
            <button
              type="button"
              onClick={resetFont}
              title="স্বাভাবিক ফন্ট"
              className="px-2.5 py-1 text-xs sm:text-sm font-bold text-gray-700 border-x border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              অ
            </button>
            <button
              type="button"
              onClick={increaseFont}
              disabled={fontLevel === FONT_LEVELS.length - 1}
              title="ফন্ট বড় করুন"
              className="px-2.5 py-1 text-xs sm:text-sm font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              অ+
            </button>
          </div>

          {/* প্রিন্ট বাটন */}
          <button
            type="button"
            onClick={() => window.print()}
            title="খবরটি প্রিন্ট করুন"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-gray-300 bg-white text-xs sm:text-sm font-semibold text-gray-700 hover:border-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>প্রিন্ট</span>
          </button>
        </div>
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
        <p
          className={`font-semibold text-gray-800 bg-gray-50 border-l-4 border-red-600 p-4 rounded-r-lg mb-6 transition-all ${currentFont.summary}`}
        >
          {news.summary}
        </p>
      )}

      {/* বিস্তারিত অনুচ্ছেদ */}
      <div className={`space-y-5 text-gray-800 transition-all ${currentFont.body}`}>
        {news.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
