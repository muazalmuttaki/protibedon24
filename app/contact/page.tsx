import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'যোগাযোগ | প্রতিবেদন২৪',
  description: 'প্রতিবেদন২৪ নিউজরুম, বার্তা বিভাগ ও বিজ্ঞাপনের জন্য যোগাযোগের তথ্য।',
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
        <div className="border-b border-gray-200 pb-6 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-red-600">
            বার্তা ও সম্পাদকীয় কার্যালয়
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
            যোগাযোগ করুন
          </h1>
          <p className="mt-3 text-base text-gray-600 leading-relaxed">
            সংবাদ, প্রেস বিজ্ঞপ্তি, মতামত কিংবা বিজ্ঞাপন সংক্রান্ত যেকোনো প্রয়োজনে নিচের ঠিকানা ও ইমেইলে আমাদের সাথে যোগাযোগ করতে পারেন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-xl p-6 bg-gray-50/50 space-y-5">
            <h2 className="text-xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
              নিউজরুম তথ্য
            </h2>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">ঠিকানা</p>
                <p className="text-sm text-gray-600 mt-0.5">ঢাকা, বাংলাদেশ</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">ইমেইল (বার্তা ও প্রেস রিলিজ)</p>
                <a
                  href="mailto:news@protibedon24.com"
                  className="text-sm text-red-600 hover:underline mt-0.5 inline-block"
                >
                  news@protibedon24.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">ফোন</p>
                <p className="text-sm text-gray-600 mt-0.5">+৮৮০ ১৭০০-০০০০০০</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">কার্যসময়</p>
                <p className="text-sm text-gray-600 mt-0.5">প্রতিদিন সকাল ৯টা – রাত ১১টা</p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 bg-white flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 border-l-4 border-red-600 pl-3">
                প্রেস বিজ্ঞপ্তি ও লেখা পাঠান
              </h2>
              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                আপনার এলাকার গুরুত্বপূর্ণ সংবাদ, ছবি বা মতামত কলাম পাঠাতে আমাদের বার্তা বিভাগে সরাসরি ইমেইল করুন। ছবির সাথে অবশ্যই সংক্ষিপ্ত ক্যাপশন, স্থান ও আলোকচিত্রীর নাম উল্লেখ করবেন।
              </p>
              <div className="mt-5 p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-700 space-y-1.5">
                <p className="font-semibold text-gray-900">বিজ্ঞাপন ও বাণিজ্যিক যোগাযোগ:</p>
                <p>ইমেইল: ads@protibedon24.com</p>
              </div>
            </div>

            <a
              href="mailto:news@protibedon24.com?subject=সংবাদ%20ও%20মতামত%20-%20প্রতিবেদন২৪"
              className="mt-6 inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>সরাসরি ইমেইল পাঠান</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
