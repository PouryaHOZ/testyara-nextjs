import { Metadata } from "next";
import TakhminClient from "../ui/takhmin/takhmin-client";
export const metadata: Metadata = {
    title: "تخمین رتبه و تراز کنکور و نهایی 1405 و 1404 با تست یارا | تاثیر قطعی یازدهم!",
    description: "با ابزار تخمین تراز و رتبه تست یارا، رتبه و تراز کنکور و نهایی 1405 و 1404 خود را دقیق و حرفه‌ای پیش‌بینی کنید. تحلیل نمرات یازدهم و دوازدهم با تاثیر قطعی معدل برای تجربی و ریاضی. همین حالا شروع کنید!",
    keywords: [
        "تخمین رتبه کنکور",
        "تخمین تراز کنکور",
        "محاسبه تراز معدل نهایی آنلاین",
        "تبدیل درصد به تراز",
        "تخمین رتبه 1405",
        "تخمین رتبه 1404",
        "تخمین تراز نهایی",
        "تحلیل نتایج کنکور",
        "نمودار تاثیر دروس",
        "تخمین رتبه تجربی",
        "تخمین رتبه ریاضی",
        "تخمین رتبه انسانی",
        "ابزار تخمین تراز",
        "برآورد رتبه",
        "آزمون آنلاین",
        "محاسبه درصد",
        "تراز نهایی",
        "تست یارا"
    ],
    // Add JSON-LD for structured data
    alternates: {
        canonical: "https://testyara.ir/takhmin",
    },
    openGraph: {
        title: "تخمین رتبه و تراز کنکور و نهایی 1405 و 1404 با تست یارا | تاثیر قطعی یازدهم!",
        description: "با ابزار تخمین تراز و رتبه تست یارا، رتبه و تراز کنکور و نهایی 1405 و 1404 خود را دقیق و حرفه‌ای پیش‌بینی کنید. تحلیل نمرات یازدهم و دوازدهم با تاثیر قطعی معدل برای تجربی و ریاضی. همین حالا شروع کنید!",
        url: "https://testyara.ir/takhmin",
        siteName: "TestYara",
        locale: "fa_IR",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "تخمین رتبه و تراز کنکور و نهایی 1405 و 1404 با تست یارا | تاثیر قطعی یازدهم!",
        description: "با ابزار تخمین تراز و رتبه تست یارا، رتبه و تراز کنکور و نهایی 1405 و 1404 خود را دقیق و حرفه‌ای پیش‌بینی کنید. تحلیل نمرات یازدهم و دوازدهم با تاثیر قطعی معدل برای تجربی و ریاضی. همین حالا شروع کنید!",
        creator: "@TestYara",
    },
}

export default function Takhmin(){
    return(<>
        <div className="app-top"/>
        <TakhminClient/>
    <script type="application/ld+json">
        {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "تخمین تراز و رتبه تست یارا",
            "operatingSystem": "ANY",
            "applicationCategory": "EducationalApplication",
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "250"
            },
            "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "IRR"
            },
            "url": "https://testyara.ir/takhmin"
        })}
    </script>
    </>)
}