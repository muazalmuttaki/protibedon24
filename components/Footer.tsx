'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin } from 'lucide-react';
import { categories } from '@/data/news';

export default function Footer() {
  const pathname = usePathname();

  // স্টুডিও পেজে ওয়েবসাইটের ফুটার লুকিয়ে রাখা
  if (pathname?.startsWith('/studio')) {
    return null;
  }

  const currentYear = new Intl.NumberFormat('bn-BD', { useGrouping: false }).format(
    new Date().getFullYear()
  );

  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* ব্র্যান্ড পরিচিতি */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block text-2xl sm:text-3xl font-bold text-gray-900">
              প্রতিবেদন<span className="text-red-600">২৪</span>
            </Link>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed max-w-sm">
              সত্য, নিরপেক্ষ ও বস্তুনিষ্ঠ সংবাদ পরিবেশনায় প্রতিশ্রুতিবদ্ধ বাংলা অনলাইন নিউজ পোর্টাল।
            </p>

            {/* সোশ্যাল মিডিয়া লিংক */}
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* বিভাগসমূহ */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
              বিভাগসমূহ
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-red-600 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* প্রতিষ্ঠান ও যোগাযোগ */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
              প্রতিষ্ঠান ও যোগাযোগ
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href="/about" className="hover:text-red-600 transition-colors">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-red-600 transition-colors">
                  যোগাযোগ করুন
                </Link>
              </li>
              <li className="flex items-center gap-2 pt-1 text-gray-500">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                <span>ঢাকা, বাংলাদেশ</span>
              </li>
              <li className="flex items-center gap-2 text-gray-500">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <span>news@protibedon24.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* নিচের কপিরাইট ও ডেভেলপার ক্রেডিট */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-gray-500">
          <p suppressHydrationWarning>© {currentYear} প্রতিবেদন২৪ — সর্বস্বত্ব সংরক্ষিত।</p>
          <p>
            Developed by{' '}
            <a
              href="https://muazalmuttaki.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-800 hover:text-red-600 transition-colors underline underline-offset-4"
            >
              Muaz Al Muttaki
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
