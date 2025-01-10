import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header, Footer} from '@/app/ui/main-header-footer'
import Visibility from "./ui/visibility";
import { SpeedInsights } from "@vercel/speed-insights/next"
import Head from "./head";


//Fonts
const iranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
})

//Metadata
export const metadata: Metadata = {
  title: {
	  template: "%s | تست یارا",
	  default: 'تست یارا'
  },
  description: "!دستیار هوشمند شما در مسیر موفقیت در کنکور! با تست یارا، در تست زنی پیشرفت کرده، رتبه بهتری کسب کنید!",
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
        <Head/>
      </head>
      <body
        className={`${iranSans.variable} font-iransans antialiased min-h-screen`}
      >
		<Visibility><Header/></Visibility>
	  <div className="relative min-h-screen">
        {children}
	  </div>
	  <Visibility><Footer/></Visibility>
    <SpeedInsights/>
      </body>
    </html>
  );
}
