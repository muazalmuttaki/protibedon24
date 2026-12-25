'use client';

import { useState } from 'react';
import { Copy, Check, Printer, Share2 } from 'lucide-react';

interface ShareButtonsProps {
  title: string;
}

export default function ShareButtons({ title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return '';
  };

  const handleCopy = async () => {
    const url = getCurrentUrl();
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(getCurrentUrl());
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`${title}\n${getCurrentUrl()}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-gray-500 flex items-center gap-1 mr-1">
        <Share2 className="w-3.5 h-3.5" />
        শেয়ার করুন:
      </span>

      <button
        onClick={handleFacebookShare}
        className="px-3 py-1.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
      >
        ফেসবুক
      </button>

      <button
        onClick={handleWhatsAppShare}
        className="px-3 py-1.5 text-xs font-semibold rounded-full bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
      >
        হোয়াটসঅ্যাপ
      </button>

      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-green-600" />
            কপি হয়েছে
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            লিংক কপি
          </>
        )}
      </button>

      <button
        onClick={() => window.print()}
        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
      >
        <Printer className="w-3.5 h-3.5" />
        প্রিন্ট
      </button>
    </div>
  );
}
