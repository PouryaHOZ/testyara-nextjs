import { Metadata } from "next";
import TakhminClient from "../ui/takhmin/takhmin-client";
export const metadata: Metadata = {
    title: "تخمین تراز و رتبه نهایی و کنکور",
    description: "با ابزار تخمین تراز و رتبه تست یارا، تراز و رتبه احتمالی خود را در رشته‌های تجربی، ریاضی و انسانی تخمین بزنید. تخمین تراز دروس نهایی، تک درس و تحلیل نتایج.",
    keywords: [
        "تخمین تراز",
        "تخمین رتبه",
        "محاسبه تراز",
        "تخمین تراز دروس نهایی",
        "تخمین تراز تک درس",
        "تحلیل نتایج کنکور",
        "نمودار تاثیر دروس",
        "تخمین رتبه کنکور",
        "تخمین رتبه تجربی",
        "تخمین رتبه ریاضی",
        "تخمین رتبه انسانی",
        "ابزار تخمین تراز",
        "برآورد رتبه",
        "آزمون آنلاین"
    ]    
}

export default function Takhmin(){
    return(<>
        <div className="app-top"/>
        <TakhminClient/>
    </>)
}