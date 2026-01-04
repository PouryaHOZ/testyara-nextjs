'use client'

import { useState, useEffect } from 'react';

// تایپ گلوبال برای gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export default function TeachingAdPopupCornerSmart() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'drhosseini-ad-click', {
        event_category: 'ad',
        event_label: 'Teaching Ad Popup',
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        role="dialog"
        aria-label="تبلیغ تدریس فیزیک و شیمی"
        className="relative group bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl min-w-[18rem] max-w-[22.5rem] md:min-w-[20rem] md:max-w-sm p-4 md:p-5 flex items-start gap-3 text-slate-800 transition-all duration-300 transform hover:scale-105"
      >
        {/* CLOSE */}
        <button
          aria-label="بستن"
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-lg font-bold z-20"
          onClick={() => setIsOpen(false)}
        >
          &times;
        </button>

        {/* IMAGE */}
        <div className="flex-shrink-0 mt-1">
          <img
            src="img/profile.jpg"
            alt="دکتر حسینی"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-400 shadow-md transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* CONTENT */}
        <div className="flex-1 min-w-0">
          {/* Headline */}
          <h3 className="leading-tight mb-1">
            <span className="block text-sm text-slate-500">
              فیزیک و شیمیت <span className="text-rose-600 font-semibold">ضعیفه؟</span>
            </span>
          </h3>

          {/* Supporting text with highlighted keywords */}
          <p className="text-xs md:text-sm text-slate-700 leading-snug">
            دکتر حسینی، <span className="text-indigo-600 font-bold">مدرس</span> و <span className="text-indigo-500 font-semibold">تدریس</span> مدارس برتر <span className="text-rose-600 font-semibold">قم</span>، می‌تونه کمکت کنه!<br/>
            اگر ساکن <span className="text-rose-600 font-semibold">قم</span> هستی، کلیک کن — <span className="text-green-600 font-semibold">مشاوره</span> و آشنایی رایگان!
          </p>

          {/* Call-to-action */}
          <div className="mt-3 flex items-center gap-2">
            <a
              href="https://moshaverhosseini.ir/qom/teaching"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className="flex-1 inline-flex items-center justify-center text-[13px] font-semibold px-3 py-1.5 rounded-lg shadow-sm cta transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <span className="leading-none">
                <span className="block text-[12px] text-slate-100">اگر ساکن قم هستی،</span>
                <span className="block text-sm md:text-base">کلیک کن — جلسه اول رایگان!</span>
              </span>
            </a>

            <button
              className="text-xs text-slate-500 hover:text-slate-700 px-2"
              onClick={() => setIsOpen(false)}
              aria-label="بستن تبلیغ"
              title="بستن"
            >
              بستن
            </button>
          </div>
        </div>

        {/* Styles */}
        <style jsx>{`
          p span {
            transition: transform 220ms ease, text-shadow 220ms ease;
          }
          .group:hover p span {
            transform: translateY(-1px);
            text-shadow: 0 1px 4px rgba(0,0,0,0.15);
          }

          .cta {
            background: linear-gradient(90deg, #4f46e5, #6366f1);
            color: white;
            box-shadow: 0 6px 18px rgba(99,102,241,0.18);
          }
          .cta:hover {
            box-shadow: 0 10px 30px rgba(99,102,241,0.28);
            transform: translateY(-3px) scale(1.02);
          }

          @keyframes popIn {
            0% { opacity: 0; transform: translateX(12px) translateY(8px) scale(0.98); }
            60% { opacity: 1; transform: translateX(0) translateY(0) scale(1.02); }
            100% { transform: translateX(0) translateY(0) scale(1); }
          }
          .group {
            animation: popIn 420ms cubic-bezier(.2,.9,.2,1);
          }
        `}</style>
      </div>
    </div>
  );
}
