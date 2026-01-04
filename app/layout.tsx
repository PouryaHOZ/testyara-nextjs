import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header, Footer} from '@/app/ui/main-header-footer'
import { GoogleAnalytics } from '@next/third-parties/google'
import CanonicalUrl from "./ui/canonical-url";
import YektanetScript from "./ui/yektanet";
import { NextWebVitalsMetric } from 'next/app';


//Fonts
const iranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
})

//Metadata
export const metadata: Metadata = {
  title: 'تست یارا | پیشرفت در کنکور!',
  openGraph:{
    siteName:"تست یارا",

  },
  description: "تست یارا، دستیار هوشمند شما برای موفقیت در کنکور! با ابزارهای متنوعی مانند شبیه‌ساز آزمون، تخمین تراز و رتبه، و تصحیح خودکار، در تست زنی پیشرفت کنید و رتبه بهتری کسب کنید. به رویاهایتان نزدیک تر شوید!",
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
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/site/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/site/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/site/favicon-16x16.png" />
        <link rel="icon" type="image/x-icon" href="/icons/site/favicon.ico" />
        <link rel="mask-icon" href="/icons/site/safari-pinned-tab.svg" color="#5bbad5" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="apple-mobile-web-app-title" content="تست یارا" />
        <GoogleAnalytics gaId="G-EMMT6HYH83"/>
        <CanonicalUrl/>
        {/* <YektanetScript/> */}
      </head>
      <body
        className={`${iranSans.variable} font-iransans antialiased min-h-screen overflow-x-hidden`}
        suppressHydrationWarning={true}
      >
		<Header/>
	  <div className="relative min-h-screen">
        {children}
	  </div>
	  <Footer/>
      </body>
    </html>
  );
}

export function reportWebVitals(metric: NextWebVitalsMetric) {
  console.log(metric);
}