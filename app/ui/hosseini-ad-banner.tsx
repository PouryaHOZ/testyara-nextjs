'use client';

import { memo } from 'react';
import profile from '@/public/img/profile.jpg';
import Image from 'next/image';

type AdVariant = 'qom' | 'online' | 'national';

interface HosseiniAdBannerProps {
  variant: AdVariant;
}

const config = {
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
    features: ['جزوه اختصاصی', 'جلسه رایگان', 'ظرفیت محدود'],
  },
  online: {
    headline: 'رتبه برتر شدن، با دکتر حسینی بهت نزدیک‌تره! 🎓✨',
    body: 'فاصله مکانی رو حذف کن. مستقیم زیر نظر دکتر حسینی، برنامه شخصی‌سازی شده خودت رو داشته باش و هر روز پیگیری شو.',
    cta: 'شروع مسیر موفقیت',
    link: 'https://moshaverhosseini.ir/online',
    theme: 'from-indigo-600 to-purple-700',
    bgLight: 'bg-indigo-50',
    textColor: 'text-indigo-900',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
    badge: 'ONLINE',
    features: ['برنامه شخصی', 'پیگیری روزانه', 'مشاوره رایگان'],
  },
  national: {
    headline: 'مشاوره کنکور در سطح اول کشور با دکتر حسینی 🇮🇷✨',
    body: 'هر کجای ایران که هستی، مستقیم و روزانه با دکتر حسینی در ارتباط باش. برنامه‌ریزی حرفه‌ای و نظارت دقیق تا خودِ روز کنکور.',
    cta: 'رزرو وقت مشاوره',
    link: 'https://moshaverhosseini.ir/online',
    theme: 'from-emerald-600 to-teal-700',
    bgLight: 'bg-emerald-50',
    textColor: 'text-emerald-900',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
    badge: 'NATIONAL',
    features: ['سراسر ایران', 'تلفنی و آنلاین', 'گارانتی نتایج'],
  }
} as const;

function HosseiniAdBanner({ variant }: HosseiniAdBannerProps) {
  const current = config[variant];

  return (
    <div className={`group relative w-full overflow-hidden rounded-3xl border-2 transition-all duration-500 hover:shadow-2xl hover:scale-[1.005] ${current.bgLight} border-current/20`}>
      {/* Special Offer Banner - Ramadan to Nowruz */}
      <div className="relative bg-linear-to-r from-amber-500 via-emerald-500 to-amber-500 bg-size-[200%_100%] animate-gradient px-4 py-2.5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjMpIi8+PC9zdmc+')] opacity-50" />
        <div className="relative flex items-center justify-center gap-3 text-white">
          <span className="text-lg animate-pulse">🌙</span>
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2">
            <span className="font-bold text-sm md:text-base tracking-wide">
              تخفیف ویژه از ماه مبارک رمضان تا عید نوروز
            </span>
            <span className="hidden sm:inline text-white/60">|</span>
            <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-bold">
              فرصت محدود
            </span>
          </div>
          <span className="text-lg">🌸</span>
        </div>
      </div>

      {/* Background Decorative Circles */}
      <div className={`absolute -top-24 -left-24 w-64 h-64 rounded-full bg-linear-to-br ${current.theme} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`} />
      <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-linear-to-br ${current.theme} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`} />

      <div className="relative flex flex-col lg:flex-row items-center justify-between p-6 md:p-8 gap-6">
        {/* Profile & Badge Section */}
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right w-full lg:w-auto">
          <div className="relative shrink-0 scale-110 md:scale-125 transition-transform duration-500 group-hover:rotate-3">
            <div className={`absolute inset-0 bg-linear-to-tr ${current.theme} rounded-full blur-xl opacity-30 group-hover:opacity-50 animate-pulse`} />
            <div className="relative p-1 bg-white rounded-full shadow-xl">
              <Image
                src={profile}
                alt="دکتر حسینی"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-gray-50"
              />
            </div>
            <div className={`absolute -bottom-1 -right-1 ${current.buttonBg} text-white px-3 py-1 rounded-full text-[10px] font-black shadow-lg border-2 border-white uppercase tracking-tighter`}>
              {current.badge}
            </div>
          </div>

          <div className="flex-1 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/70 border border-white shadow-sm">
              <span className={`w-2 h-2 rounded-full ${current.buttonBg} animate-ping`} />
              <span className={`text-[10px] md:text-xs font-bold ${current.textColor} opacity-80 uppercase tracking-widest`}>
                پیشنهاد ویژه فصل
              </span>
            </div>

            <h4 className={`text-xl md:text-2xl lg:text-3xl font-black ${current.textColor} leading-tight tracking-tight`}>
              {current.headline}
            </h4>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-2xl font-medium opacity-90">
              {current.body}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
              {current.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-1.5 text-xs font-bold text-gray-600 bg-white/50 px-3 py-1.5 rounded-full border border-gray-200/50">
                  <svg className="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Button Section */}
        <div className="shrink-0 w-full sm:w-auto flex flex-col items-center gap-3">
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/btn relative inline-flex w-full sm:w-auto items-center justify-center gap-3 ${current.buttonBg} text-white text-lg md:text-xl font-black py-4 px-8 rounded-2xl shadow-xl shadow-current/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95`}
          >
            <span className="relative z-10">{current.cta}</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 relative z-10 transition-transform group-hover/btn:-translate-x-1.25" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <div className="absolute inset-0 rounded-2xl bg-white/20 scale-x-0 group-hover/btn:scale-x-100 origin-right transition-transform duration-500" />
          </a>
          <p className="text-center text-[10px] md:text-xs font-bold text-gray-500 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            همین حالا اقدام کنید • ظرفیت محدود
          </p>
        </div>
      </div>
    </div>
  );
}

export default memo(HosseiniAdBanner);
