'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Search, Calendar, ChevronRight } from 'lucide-react';
import { categories } from '@/data/news';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [todayDate, setTodayDate] = useState('');

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const formatted = new Intl.DateTimeFormat('bn-BD', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
    setTodayDate(formatted);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  if (pathname.startsWith('/studio')) return null;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      {/* টপ ইউটিলিটি বার */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between text-xs sm:text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{todayDate || 'ঢাকা, বাংলাদেশ'}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/category/latest"
              className="flex items-center gap-1.5 font-medium text-gray-700 hover:text-red-600"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              সর্বশেষ আপডেট
            </Link>
            <span className="text-gray-300">|</span>
            <Link href="/category/photos" className="hover:text-red-600 transition-colors">
              ছবিঘর
            </Link>
          </div>
        </div>
      </div>

      {/* মেইন লোগো ও সার্চ বার */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="মেনু"
            className="lg:hidden p-2 -ml-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link href="/" className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              প্রতিবেদন<span className="text-red-600">২৪</span>
            </span>
            <span className="hidden sm:inline-block text-xs font-medium text-gray-400 border-l border-gray-200 pl-2 ml-1">
              সত্য ও বস্তুনিষ্ঠ সংবাদ
            </span>
          </Link>
        </div>

        {/* ডান পাশে সার্চ */}
        <div className="flex items-center gap-2">
          {searchOpen ? (
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-gray-50 border border-gray-300 rounded-full px-3 py-1.5 w-48 sm:w-64"
            >
              <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="খবর খুঁজুন..."
                autoFocus
                className="bg-transparent text-sm text-gray-800 outline-none w-full"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="text-gray-400 hover:text-gray-700 ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="খুঁজুন"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-sm text-gray-600 hover:border-gray-400 hover:text-gray-900 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">খুঁজুন</span>
            </button>
          )}
        </div>
      </div>

      {/* ডেস্কটপ ক্যাটাগরি নেভিগেশন */}
      <nav className="hidden lg:block border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-1 overflow-x-auto">
            <li>
              <Link
                href="/"
                className={`inline-block px-3.5 py-2.5 text-[15px] font-semibold transition-colors border-b-2 ${
                  pathname === '/'
                    ? 'text-red-600 border-red-600'
                    : 'text-gray-700 border-transparent hover:text-red-600 hover:border-red-600'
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
                    className={`inline-block px-3.5 py-2.5 text-[15px] font-semibold transition-colors border-b-2 ${
                      isActive
                        ? 'text-red-600 border-red-600'
                        : 'text-gray-700 border-transparent hover:text-red-600 hover:border-red-600'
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
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <ul className="divide-y divide-gray-100 px-4 py-2">
            <li>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 text-base font-medium text-gray-800 hover:text-red-600"
              >
                <span>প্রচ্ছদ</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 text-base font-medium text-gray-800 hover:text-red-600"
                >
                  <span>{cat.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
