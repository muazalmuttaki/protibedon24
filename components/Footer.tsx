'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin } from 'lucide-react';
import { categories } from '@/data/news';

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/studio')) return null;

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="text-2xl font-bold text-gray-900">
            প্রতিবেদন<span className="text-red-600">২৪</span>
          </Link>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            সত্য, নিরপেক্ষ ও দ্রুততম সংবাদের প্রতিশ্রুতি নিয়ে আমাদের পথচলা। দেশ-বিদেশের সর্বশেষ খবর,
            বিশ্লেষণ ও ছবির গল্প পড়ুন যেকোনো সময়।
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
            বিভাগসমূহ
          </h4>
          <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
            {categories.slice(0, 8).map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-gray-600 hover:text-red-600 transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
            সম্পাদকীয় ও যোগাযোগ
          </h4>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="font-medium text-gray-800">সম্পাদক ও প্রকাশক: প্রতিবেদন২৪ ডেস্ক</p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
              <span>কার্যালয়: ঢাকা, বাংলাদেশ</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-400 shrink-0" />
              <span>news@protibedon24.com</span>
            </p>
          </div>
        </div>
      </div>

      {/* কপিরাইট ও ডেভেলপার ক্রেডিট বার */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500 text-center">
          <p>© ২০২৬ প্রতিবেদন২৪। সর্বস্বত্ব সংরক্ষিত।</p>

          <p>
            Developed by{' '}
            <a
              href="https://muazalmuttaki.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-800 hover:text-red-600 hover:underline transition-colors"
            >
              Muaz Al Muttaki
            </a>
          </p>

          <div className="flex items-center gap-4">
            <Link href="/category/latest" className="hover:text-gray-900 transition-colors">
              সর্বশেষ
            </Link>
            <Link href="/category/photos" className="hover:text-gray-900 transition-colors">
              ছবিঘর
            </Link>
            <Link href="/search" className="hover:text-gray-900 transition-colors">
              অনুসন্ধান
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
