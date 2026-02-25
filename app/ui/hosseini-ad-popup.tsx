'use client';

import { useState, useEffect, useRef } from 'react';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

type PopupVariant = 'qom' | 'online';

export default function HosseiniAdPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<PopupVariant>('qom');
  const [secondsLeft, setSecondsLeft] = useState(300);
  const hasShownRef = useRef(false);

  useEffect(() => {
    const detectCity = async () => {
      try {
        const response = await fetch('http://ip-api.com/json/');
        const data = await response.json();

        if (data && (data.city === 'Qom' || data.regionName === 'Qom')) {
          setVariant('qom');
        } else {
          setVariant('online');
        }
      } catch {
        setVariant(Math.random() > 0.5 ? 'qom' : 'online');
      }
    };

    detectCity();

    const autoShowTimer = setTimeout(() => {
      if (!hasShownRef.current) {
        setIsOpen(true);
        hasShownRef.current = true;
      }
    }, 4000);

    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownRef.current) {
        setIsOpen(true);
        hasShownRef.current = true;
      }
    };

    document.addEventListener('mouseleave', handleMouseOut);

    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 300));
    }, 1000);

    return () => {
      clearTimeout(autoShowTimer);
      document.removeEventListener('mouseleave', handleMouseOut);
      clearInterval(timer);
    };
  }, []);

  const handleClick = () => {
    if (window?.gtag) {
      window.gtag('event', 'drhosseini-ad-click', {
        event_category: 'ad',
        event_label: variant,
      });
    }
  };

  if (!isOpen) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const config = {
    qom: {
      headline: 'قم هستی؟ این فرصت رو از دست نده ⚗️',
      body: 'کلاس‌های حضوری فیزیک و شیمی با متد مفهومی + تستی.',
      cta: 'رزرو کلاس حضوری',
      link: 'https://moshaverhosseini.ir/qom/teaching',
      theme: 'from-amber-500 to-orange-600',
      button: 'bg-amber-600 hover:bg-amber-700',
    },
    online: {
      headline: 'مشاوره مستقیم برای رتبه برتر شدن 🎓',
      body: 'برنامه شخصی‌سازی شده + پیگیری روزانه تا کنکور.',
      cta: 'رزرو مشاوره آنلاین',
      link: 'https://moshaverhosseini.ir/online',
      theme: 'from-indigo-600 to-purple-700',
      button: 'bg-indigo-600 hover:bg-indigo-700',
    }
  };

  const current = config[variant];

  return (
    <div className="fixed bottom-6 right-6 z-[9999] w-[calc(100%-2rem)] max-w-[360px] animate-in fade-in slide-in-from-bottom-10 duration-500">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">

        {/* Campaign Header */}
        <div className={`bg-gradient-to-r ${current.theme} text-white px-5 py-4`}>
          <div className="text-xs font-bold opacity-90">
            کمپین ویژه رمضان تا نوروز
          </div>
          <div className="text-sm font-black mt-1">
            قیمت عادی هر ۳۰ دقیقه:
            <span className="line-through mx-2 opacity-80">
              ۴۰۰٬۰۰۰ تومان
            </span>
          </div>
        </div>

        <div className="p-5">

          <div className="flex items-center gap-4 mb-4">
            <img
              src="/img/profile.jpg"
              alt="دکتر حسینی"
              className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-lg"
            />

            <div>
              <h3 className="text-sm font-black text-gray-800 leading-tight">
                {current.headline}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {current.body}
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl py-2 px-3 text-center mb-4">
            <div className="text-[11px] font-bold text-gray-600">
              فرصت باقی‌مانده برای استفاده از شرایط ویژه
            </div>
            <div className="text-lg font-black text-gray-800 tracking-widest">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
          </div>

          {/* CTA */}
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className={`w-full ${current.button} text-white text-sm font-bold py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex justify-center`}
          >
            {current.cta}
          </a>

          <button
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full text-gray-400 text-[10px] hover:text-gray-600"
          >
            بعداً
          </button>

        </div>
      </div>
    </div>
  );
}