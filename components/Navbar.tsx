'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Calendar, Menu, Search, X } from 'lucide-react';
import { categories } from '@/data/news';

function getTodayBanglaDate(): string {
  return new Intl.DateTimeFormat('bn-BD', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  }).format(new Date());
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const pathname = usePathname();
  const router = useRouter();

  // স্টুডিও পেজে ওয়েবসাইটের হেডার লুকিয়ে রাখা (যাতে স্টুডিও ফুল-স্ক্রিন পায়)
  if (pathname?.startsWith('/studio')) {
    return null;
  }

  const todayDate = getTodayBanglaDate();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 print:hidden">
      {/* মূল হেডার অংশ (বামে তারিখ, ঠিক মাঝখানে লোগো, ডানে সার্চ) */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* বাম কলাম: মোবাইলে মেনু বাটন, ডেস্কটপে আজকের তারিখ */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setMobileSearchOpen(false);
              }}
              aria-label="মেনু"
              className="lg:hidden p-2 -ml-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="hidden lg:flex items-center gap-1.5 text-sm text-gray-600">
              <Calendar className="w-4 h-4 text-red-600 shrink-0" />
              <span suppressHydrationWarning>{todayDate}</span>
            </div>
          </div>

          {/* মাঝের কলাম: একদম মাঝ বরাবর লোগো */}
          <div className="flex flex-col items-center justify-center text-center">
            <Link
              href="/"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 leading-none whitespace-nowrap"
            >
              প্রতিবেদন<span className="text-red-600">২৪</span>
            </Link>
            <span className="hidden sm:block mt-1 text-[11px] text-gray-500 tracking-wide">
              সত্য ও বস্তুনিষ্ঠ সংবাদ
            </span>
          </div>

          {/* ডান কলাম: ডেস্কটপে সার্চ বার, মোবাইলে সার্চ বাটন */}
          <div className="flex items-center justify-end">
            <form onSubmit={handleSearch} className="hidden lg:flex items-center w-full max-w-[240px]">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="খবর খুঁজুন..."
                  className="w-full pl-3.5 pr-9 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-full text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-red-500 transition-colors"
                />
                <button
                  type="submit"
                  aria-label="খুঁজুন"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-label="খবর খুঁজুন"
              className="lg:hidden p-2 -mr-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* মোবাইল সার্চ বক্স */}
        {mobileSearchOpen && (
          <form onSubmit={handleSearch} className="lg:hidden mt-3 pt-3 border-t border-gray-100">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="খবর খুঁজুন..."
                autoFocus
                className="w-full pl-4 pr-10 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-red-500"
              />
              <button
                type="submit"
                aria-label="খুঁজুন"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ডেস্কটপ নেভিগেশন বার (পিসিতে বাম পাশ থেকে সাজানো বিভাগসমূহ) */}
      <nav className="hidden lg:block border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center justify-start gap-6 xl:gap-7 overflow-x-auto">
            <li>
              <Link
                href="/"
                className={`block py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  pathname === '/'
                    ? 'text-red-600 border-red-600'
                    : 'text-gray-700 border-transparent hover:text-red-600'
                }`}
              >
                প্রচ্ছদ
              </Link>
            </li>
            {categories.map((cat) => {
              const isActive = pathname === `/category/${cat.slug}`;
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`block py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-red-600 border-red-600'
                        : 'text-gray-700 border-transparent hover:text-red-600'
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* মোবাইল ড্রপডাউন মেনু */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 pb-2.5 mb-2.5 border-b border-gray-100">
            <Calendar className="w-3.5 h-3.5 text-red-600 shrink-0" />
            <span suppressHydrationWarning>{todayDate}</span>
          </div>

          <ul className="grid grid-cols-2 gap-1.5">
            <li>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname === '/'
                    ? 'bg-red-50 text-red-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
                }`}
              >
                প্রচ্ছদ
              </Link>
            </li>
            {categories.map((cat) => {
              const isActive = pathname === `/category/${cat.slug}`;
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-red-50 text-red-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
