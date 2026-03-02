'use client';

import { useState, useEffect, useRef } from 'react';
import profile from '@/public/img/profile.jpg';
import Image from 'next/image';

// Global type for gtag
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type PopupVariant = 'qom' | 'online';

export default function HosseiniAdPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<PopupVariant>('qom');
  const hasShownRef = useRef(false);

  useEffect(() => {
    // Detect city and set variant
    const detectCity = async () => {
      try {
        const response = await fetch('http://ip-api.com/json/');
        const data = await response.json();

        // Check for Qom (ip-api returns English names)
        if (data && (data.city === 'Qom' || data.regionName === 'Qom')) {
          setVariant('qom');
        } else {
          setVariant('online');
        }
      } catch {
        // Fallback to random if API fails
        setVariant(Math.random() > 0.5 ? 'qom' : 'online');
      }
    };

    detectCity();

    // Show after 5 seconds automatically if not triggered by exit intent
    const autoShowTimer = setTimeout(() => {
      if (!hasShownRef.current) {
        setIsOpen(true);
        hasShownRef.current = true;
      }
    }, 5000);

    // Exit intent logic
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownRef.current) {
        setIsOpen(true);
        hasShownRef.current = true;
      }
    };

    document.addEventListener('mouseleave', handleMouseOut);

    return () => {
      clearTimeout(autoShowTimer);
      document.removeEventListener('mouseleave', handleMouseOut);
    };
  }, []);

  const handleClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'drhosseini-ad-click', {
        event_category: 'ad',
        event_label: variant === 'qom' ? 'Qom Physics Ad' : 'Online Consultation Ad',
      });
    }
  };

  if (!isOpen) return null;

  const config = {
    qom: {
      headline: 'غول فیزیک و شیمی رو در قم کیش‌ومات کن! ⚗️⚡️',
      body: 'یادگیری مفهومی و تستی با متد دکتر حسینی (دبیر رسمی آموزش و پرورش). از نمره ۲۰ نهایی تا درصدهای بالای کنکور.',
      hook: 'جلسه اول رفع اشکال + جزوه اختصاصی رایگان!',
      cta: 'می‌خوام رزرو کنم!',
      link: 'https://moshaverhosseini.ir/qom/teaching',
      theme: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      textColor: 'text-amber-900',
      buttonBg: 'bg-amber-600 hover:bg-amber-700',
      location: '📍 قم',
    },
    online: {
      headline: 'رتبه برتر شدن، از اون چیزی که فکر می‌کنی بهت نزدیک‌تره! 🎓✨',
      body: 'فاصله مکانی رو حذف کن. زیر نظر رتبه برتر پزشکی، برنامه شخصی‌سازی شده خودت رو داشته باش.',
      hook: 'جلسه اول مشاوره + برنامه‌ریزی هفتگی رایگان!',
      cta: 'شروع مسیر موفقیت',
      link: 'https://moshaverhosseini.ir/online',
      theme: 'from-indigo-600 to-purple-700',
      bgLight: 'bg-indigo-50',
      iconBg: 'bg-indigo-100',
      textColor: 'text-indigo-900',
      buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
      location: '🌐 آنلاین',
    }
  };

  const current = config[variant];

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-9999 w-[calc(100%-2rem)] max-w-100 animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div
        className="relative bg-white rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.2)] border border-gray-100 overflow-hidden transform transition-all"
        role="dialog"
        aria-modal="false"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 left-3 p-1.5 rounded-full bg-white/80 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors z-20 shadow-sm"
          aria-label="بستن"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Special Offer Banner - Ramadan to Nowruz */}
        <div className="relative bg-linear-to-r from-amber-500 via-emerald-500 to-amber-500 bg-size-[200%_100%] animate-gradient px-4 py-2.5">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjMpIi8+PC9zdmc+')] opacity-50" />
          <div className="relative flex items-center justify-center gap-2 text-white">
            <span className="text-base">🌙</span>
            <span className="font-bold text-sm md:text-base tracking-wide">
              تخفیف ویژه از ماه مبارک رمضان تا عید نوروز
            </span>
            <span className="text-base">🌸</span>
          </div>
        </div>

        <div className="p-5 md:p-6">
          <div className="flex flex-col items-center text-center">
            {/* Image / Avatar */}
            <div className="relative mb-4">
              <div className={`absolute inset-0 bg-linear-to-br ${current.theme} rounded-full blur-md opacity-40 animate-pulse`} />
              <Image
                src={profile}
                alt="دکتر حسینی"
                className="relative w-18 h-18 rounded-full object-cover border-3 border-white shadow-xl"
              />
              <div className={`absolute -bottom-1 -right-1 ${current.iconBg} ${current.textColor} px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md border-2 border-white`}>
                {current.location}
              </div>
            </div>

            {/* Content */}
            <h3 className={`text-lg font-black ${current.textColor} leading-tight mb-2`}>
              {current.headline}
            </h3>

            <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
              {current.body}
            </p>

            {/* Urgency Box with Discount Highlight */}
            <div className={`${current.bgLight} w-full py-3 px-4 rounded-xl mb-4 border-2 border-dashed border-current/30 relative overflow-hidden`}>
              <div className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-bl-lg">
                محدود
              </div>
              <p className={`text-xs font-bold ${current.textColor} leading-relaxed`}>
                ✨ {current.hook}
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-4 mb-4 text-[10px] text-gray-500">
              <div className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>ظرفیت محدود</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>رضایت بالا</span>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className={`group relative w-full ${current.buttonBg} text-white text-sm font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]`}
            >
              <span>{current.cta}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </a>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-3 text-gray-400 hover:text-gray-600 text-[11px] transition-colors"
            >
              شاید بعداً، فعلاً نه
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
