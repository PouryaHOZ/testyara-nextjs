'use client'

import { useState, useEffect, useRef } from 'react';

// Global type for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

type PopupVariant = 'qom' | 'online';

export default function HosseiniAdPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<PopupVariant>('qom');
  const [countdown, setCountdown] = useState(59);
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
      } catch (error) {
        console.error('Error detecting city:', error);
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

    // Countdown timer for urgency
    const countdownInterval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 59));
    }, 1000);

    return () => {
      clearTimeout(autoShowTimer);
      document.removeEventListener('mouseleave', handleMouseOut);
      clearInterval(countdownInterval);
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
      body: 'یادگیری مفهومی و تستی با متد دکتر حسینی (دبیر رسمی آموزش و پرورش). از نمره ۲۰ نهایی تا درصدهای بالای کنکور، راه میان‌بر همین‌جاست.',
      hook: 'فقط برای ۵ نفر اول: جلسه اول رفع اشکال رایگان!',
      cta: 'می‌خوام رزرو کنم!',
      link: 'https://moshaverhosseini.ir/qom/teaching',
      theme: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50',
      iconBg: 'bg-amber-100',
      textColor: 'text-amber-900',
      buttonBg: 'bg-amber-600 hover:bg-amber-700',
    },
    online: {
      headline: 'رتبه برتر شدن، از اون چیزی که فکر می‌کنی بهت نزدیک‌تره! 🎓✨',
      body: 'فاصله مکانی رو حذف کن. زیر نظر رتبه برتر پزشکی، برنامه شخصی‌سازی شده خودت رو داشته باش و هر روز چک شو.',
      hook: 'همین حالا: رزرو وقت مشاوره تلفنی (کاملاً رایگان)',
      cta: 'شروع مسیر موفقیت',
      link: 'https://moshaverhosseini.ir/online',
      theme: 'from-indigo-600 to-purple-700',
      bgLight: 'bg-indigo-50',
      iconBg: 'bg-indigo-100',
      textColor: 'text-indigo-900',
      buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
    }
  };

  const current = config[variant];

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[9999] w-[calc(100%-2rem)] max-w-[340px] md:max-w-[380px] animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div 
        className="relative bg-white rounded-2xl md:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden transform transition-all"
        role="dialog"
        aria-modal="false"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-2 md:top-3 md:right-3 p-1.5 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors z-20"
          aria-label="بستن"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Top Gradient Bar */}
        <div className={`h-1 bg-gradient-to-r ${current.theme}`} />

        <div className="p-4 md:p-6">
          <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0 md:text-center">
            {/* Image / Avatar (Smaller and Side-by-side on mobile) */}
            <div className="relative shrink-0 md:mb-4">
              <img
                src="/img/profile.jpg"
                alt="دکتر حسینی"
                className="relative w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-white shadow-lg"
              />
              <div className={`absolute -bottom-1 -right-1 ${current.iconBg} ${current.textColor} px-1.5 py-0.5 rounded-full text-[8px] md:text-[10px] font-bold shadow-sm border border-white`}>
                {variant === 'qom' ? '📍 قم' : '🌐 آنلاین'}
              </div>
            </div>

            <div className="flex-1">
              {/* Content (More compact) */}
              <h3 className={`text-sm md:text-lg font-black ${current.textColor} leading-tight mb-1`}>
                {current.headline}
              </h3>
              
              <p className="hidden md:block text-gray-600 text-xs md:text-sm leading-relaxed mb-4">
                {current.body}
              </p>
              
              <div className="md:hidden">
                <p className={`text-[10px] font-bold ${current.textColor} mb-2`}>
                  {current.hook}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 md:mt-0 flex flex-col items-center">
            {/* Urgency Box (Hidden on mobile to save space, shown on MD+) */}
            <div className={`hidden md:block ${current.bgLight} w-full py-2 px-3 rounded-xl mb-5 border border-dashed border-current/20`}>
              <p className={`text-[11px] font-bold ${current.textColor}`}>
                {current.hook}
              </p>
            </div>

            {/* CTA Button */}
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className={`group relative w-full ${current.buttonBg} text-white text-[11px] md:text-sm font-bold py-2.5 md:py-3 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2`}
            >
              <span>{current.cta}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 md:h-4 md:w-4 transition-transform group-hover:translate-x-[-3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </a>

            <button
              onClick={() => setIsOpen(false)}
              className="mt-2 text-gray-400 hover:text-gray-600 text-[9px] md:text-[10px] transition-colors"
            >
              بعداً
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
