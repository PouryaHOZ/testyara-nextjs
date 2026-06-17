import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Header, Footer } from '@/app/ui/main-header-footer';
import { GoogleAnalytics } from '@next/third-parties/google';
import CanonicalUrl from './ui/canonical-url';
import { Analytics } from '@vercel/analytics/next';
// import YektanetScript from './ui/yektanet';
// import TeachingAdPopup from './ui/hosseini-ad-popup';

//Fonts
const iranSans = localFont({
  src: './fonts/IRANSansXV.woff',
  variable: '--font-iransans'
});

//Metadata
export const metadata: Metadata = {
  title: 'تست یارا | پیشرفت در کنکور!',
  openGraph: {
    siteName: 'تست یارا',

  },
  description: 'تست یارا، دستیار هوشمند شما برای موفقیت در کنکور! با ابزارهای متنوعی مانند شبیه‌ساز آزمون، تخمین تراز و رتبه، و تصحیح خودکار، در تست زنی پیشرفت کنید و رتبه بهتری کسب کنید. به رویاهایتان نزدیک تر شوید!',
  keywords: [
    'تخمین تراز کنکور',
    'پیش‌بینی رتبه کنکور',
    'ابزار تست آنلاین',
    'شبیه‌ساز کنکور',
    'تحلیل تراز کنکور',
    'تصحیح آنلاین تست‌ها',
    'تخمین تراز دقیق',
    'ابزار تخمین رتبه کنکور',
    'تست یارا',
    'تست کنکور آنلاین',
    'تحلیل دقیق تراز کنکور',
    'شبیه‌ساز آزمون کنکور',
    'کنکور آنلاین',
    'رتبه کنکور هوشمند',
    'تخمین سریع تراز کنکور',
    'سنجش عملکرد کنکور',
    'مدیریت زمان تست کنکور',
    'آزمون‌های شبیه‌سازی کنکور',
    'ابزار آنلاین تصحیح تست‌ها',
    'پیش‌بینی نتیجه کنکور',
    'ابزار تحلیل آزمون کنکور',
    'شبیه‌ساز آزمون آنلاین',
    'تمرین آنلاین کنکور',
    'آزمون کنکور با تحلیل دقیق'
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" dir="rtl">
      <head>
        <meta name="apple-mobile-web-app-title" content="تست یارا" />
        <GoogleAnalytics gaId="G-EMMT6HYH83"/>
        <CanonicalUrl/>
        {/* <YektanetScript/> */}
      </head>
      <body
        className={`${iranSans.variable} font-iransans antialiased min-h-screen`}
      >
		<Header/>
	  <div className="relative min-h-screen">
        {children}
        <Analytics />
        {/* <TeachingAdPopup/> */}
	  </div>
	  <Footer/>
      </body>
    </html>
  );
}
