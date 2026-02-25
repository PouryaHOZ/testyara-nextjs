'use client';

import React from 'react';

// Global type for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

type AdVariant = 'qom' | 'online' | 'national';

interface HosseiniAdBannerProps {
  variant: AdVariant;
  position?: 'a' | 'b' | 'c';
}

export default function HosseiniAdBanner({ variant, position }: HosseiniAdBannerProps) {
  const config = {
    national: {
      headline: 'مشاوره کنکور در سطح اول کشور با دکتر حسینی 🇮🇷✨',
      body: 'ارتباط مستقیم و روزانه با دکتر حسینی، برنامه‌ریزی حرفه‌ای و نظارت دقیق تا روز کنکور.',
      cta: 'رزرو وقت مشاوره',
      link: 'https://moshaverhosseini.ir/online',
      theme: 'from-emerald-600 to-teal-700',
      bgLight: 'bg-emerald-50',
      textColor: 'text-emerald-900',
      buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
      badge: 'NATIONAL',
    },
    qom: {
      headline: 'غول فیزیک و شیمی رو در قم کیش‌ومات کن! ⚗️⚡️',
      body: 'یادگیری مفهومی و تستی با متد دکتر حسینی (دبیر رسمی آموزش و پرورش). از نمره ۲۰ نهایی تا درصدهای بالای کنکور.',
      cta: 'می‌خوام رزرو کنم!',
      link: 'https://moshaverhosseini.ir/qom/teaching',
      theme: 'from-amber-500 to-orange-600',
      bgLight: 'bg-amber-50',
      textColor: 'text-amber-900',
      buttonBg: 'bg-amber-600 hover:bg-amber-700',
      badge: 'OFFLINE',
    },
    online: {
      headline: 'رتبه برتر شدن، با دکتر حسینی بهت نزدیک‌تره! 🎓✨',
      body: 'برنامه شخصی‌سازی شده، پیگیری روزانه و مسیر دقیق رسیدن به رتبه برتر.',
      cta: 'شروع مسیر موفقیت',
      link: 'https://moshaverhosseini.ir/online',
      theme: 'from-indigo-600 to-purple-700',
      bgLight: 'bg-indigo-50',
      textColor: 'text-indigo-900',
      buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
      badge: 'ONLINE',
    }
  };

  const current = config[variant];

  const handleClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'drhosseini-banner-click', {
        event_category: 'ad',
        event_label: `${variant}${position ? `-${position}` : ''}`,
      });
    }
  };

  return (
    <div className={`group relative w-full overflow-hidden rounded-3xl border transition-all duration-500 hover:shadow-2xl ${current.bgLight} border-current/10`}>

      {/* 🎯 Top Promo Bar (No Overlap) */}
      <div className="w-full bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-6">

        <div className="flex items-center gap-3 text-center md:text-right">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>

          <span className="font-black text-sm md:text-base tracking-wide">
            تخفیف ویژه از ماه مبارک رمضان تا عید نوروز
          </span>
        </div>

        <div className="text-xs md:text-sm font-medium opacity-95">
          قیمت عادی هر ۳۰ دقیقه مشاوره:
          <span className="line-through mx-2 opacity-80">
            ۴۰۰٬۰۰۰ تومان
          </span>
          اکنون با شرایط ویژه ثبت‌نام کنید
        </div>
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col lg:flex-row items-center justify-between p-6 md:p-10 gap-8">

        {/* Profile */}
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-right w-full lg:w-auto">
          <div className="relative shrink-0 scale-110 md:scale-125 transition-transform duration-500 group-hover:rotate-3">
            <div className={`absolute inset-0 bg-linear-to-tr ${current.theme} rounded-full blur-xl opacity-30`} />
            <div className="relative p-1 bg-white rounded-full shadow-xl">
              <img
                src="/img/profile.jpg"
                alt="دکتر حسینی"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-gray-50"
              />
            </div>
            <div className={`absolute -bottom-1 -right-1 ${current.buttonBg} text-white px-3 py-1 rounded-full text-[10px] font-black shadow-lg border-2 border-white uppercase tracking-tighter`}>
              {current.badge}
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <h4 className={`text-xl md:text-3xl font-black ${current.textColor} leading-tight`}>
              {current.headline}
            </h4>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl font-medium opacity-90">
              {current.body}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="shrink-0 w-full sm:w-auto">
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className={`group/btn relative inline-flex w-full sm:w-auto items-center justify-center gap-3 ${current.buttonBg} text-white text-lg md:text-xl font-black py-5 px-10 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95`}
          >
            <span className="relative z-10">{current.cta}</span>
          </a>

          <p className="text-center mt-3 text-[10px] md:text-xs font-bold text-gray-400 animate-pulse">
            ظرفیت محدود • کمپین زمان‌دار
          </p>
        </div>
      </div>
    </div>
  );
}