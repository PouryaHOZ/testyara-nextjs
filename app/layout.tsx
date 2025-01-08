import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header, Footer} from '@/app/ui/main-header-footer'
import Visibility from "./ui/visibility";
import { SpeedInsights } from "@vercel/speed-insights/next"


//Fonts
const iranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
})
const Khodkar = localFont({
  src: "./fonts/far-khodkar.woff",
  variable: "--font-khodkar"
})
const BZiba = localFont({
  src: "./fonts/b-ziba.woff",
  variable: "--font-bziba"
})
const Morvarid = localFont({
  src: "./fonts/far-morvarid.woff",
  variable: "--font-morvarid"
})

//Metadata
export const metadata: Metadata = {
  title: {
	  template: "%s | تست یارا",
	  default: 'تست یارا'
  },
  description: "ارتقا تحصیلی با تست یارا",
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
      </head>
      <body
        className={`${iranSans.variable} ${Khodkar.variable} ${BZiba.variable} ${Morvarid.variable} font-iransans antialiased min-h-screen`}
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
