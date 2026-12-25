import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Newspaper, ShieldCheck, Target } from 'lucide-react';

export const metadata: Metadata = {
  title: 'আমাদের সম্পর্কে | প্রতিবেদন২৪',
  description: 'প্রতিবেদন২৪ — সত্য, নিরপেক্ষ ও বস্তুনিষ্ঠ সংবাদ পরিবেশনায় প্রতিশ্রুতিবদ্ধ বাংলা অনলাইন নিউজ পোর্টাল।',
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
        <div className="border-b border-gray-200 pb-6 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
            পরিচিতি
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
            আমাদের সম্পর্কে
          </h1>
          <p className="mt-3 text-base sm:text-lg text-gray-600 leading-relaxed">
            <strong className="text-gray-900">প্রতিবেদন২৪</strong> একটি স্বাধীন ও আধুনিক বাংলা অনলাইন নিউজ পোর্টাল। দেশ-বিদেশের সর্বশেষ ঘটনা, মাঠপর্যায়ের প্রতিবেদন এবং প্রাণবন্ত ফটো স্টোরি পাঠকের কাছে দ্রুত ও নির্ভুলভাবে পৌঁছে দেওয়াই আমাদের মূল লক্ষ্য।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50">
            <ShieldCheck className="w-7 h-7 text-red-600 mb-3" />
            <h2 className="text-lg font-bold text-gray-900">বস্তুনিষ্ঠতা</h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              প্রতিটি সংবাদ প্রকাশের আগে তথ্যের উৎস ও সত্যতা যাচাই করা আমাদের সর্বোচ্চ অগ্রাধিকার।
            </p>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50">
            <Newspaper className="w-7 h-7 text-red-600 mb-3" />
            <h2 className="text-lg font-bold text-gray-900">মাঠের সাংবাদিকতা</h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              জনজীবনের সমস্যা, সম্ভাবনা ও প্রান্তিক মানুষের গল্পকে ছবি ও লেখায় তুলে ধরা।
            </p>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50">
            <Target className="w-7 h-7 text-red-600 mb-3" />
            <h2 className="text-lg font-bold text-gray-900">দ্রুত ও স্পষ্ট উপস্থাপনা</h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              বিভ্রান্তিকর শিরোনাম এড়িয়ে সহজ, সাবলীল ও পরিচ্ছন্ন পাঠ-অভিজ্ঞতা নিশ্চিত করা।
            </p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <h2 className="text-xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
            আমাদের সম্পাদকীয় নীতিমালা
          </h2>
          <ul className="space-y-2.5 pt-1">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>গুজব বা অসমর্থিত সূত্রের ওপর ভিত্তি করে কোনো সংবাদ প্রকাশ করা হয় না।</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>কোনো সংবাদে তথ্যগত ত্রুটি দৃষ্টিগোচর হলে তা দ্রুত সংশোধন ও স্পষ্টভাবে উল্লেখ করা হয়।</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>আলোকচিত্র ও প্রতিবেদনে সংশ্লিষ্ট আলোকচিত্রী এবং প্রতিবেদকের ক্রেডিট যথাযথভাবে সংরক্ষণ করা হয়।</span>
            </li>
          </ul>
        </div>

        <div className="mt-10 p-6 rounded-xl bg-gray-50 border border-gray-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">কোনো মতামত বা সংবাদ পাঠাতে চান?</h3>
            <p className="text-sm text-gray-600 mt-1">
              আমাদের নিউজরুম ও সম্পাদকীয় বিভাগের সাথে সরাসরি যোগাযোগ করুন।
            </p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
          >
            যোগাযোগ করুন
          </Link>
        </div>
      </div>
    </div>
  );
}
