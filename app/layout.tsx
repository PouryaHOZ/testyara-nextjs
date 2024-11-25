import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header, Footer} from '@/app/ui/main-header-footer'
import Visibility from "./ui/visibility";

const dirooz = localFont({
  src: "./fonts/Dirooz.woff",
  variable: "--font-dirooz"
});
const nahid = localFont({
  src: "./fonts/Nahid.woff",
  variable: "--font-nahid"
});
const parvaz = localFont({
  src: "./fonts/Parvaz.woff",
  variable: "--font-parvaz"
});
const iranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
})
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
      <body
        className={`${iranSans.variable} font-iransans antialiased min-h-screen`}
      >
		<Visibility><Header/></Visibility>
	  <div className="relative min-h-screen">
        {children}
	  </div>
	  <Visibility><Footer/></Visibility>
      </body>
    </html>
  );
}
