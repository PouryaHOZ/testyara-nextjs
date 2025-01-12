import examPosterSixth from '@/public/img/exam-poster-6th-grade.jpg'
import examPosterNineth from '@/public/img/exam-poster-9th-grade.jpg'
import Image from 'next/image'
import Link from 'next/link'
export default function ExamIntroductionElement({info}:{info: {n: number, duration: number, grade:number, count: number, id:string  } }){
    return (<div className="flex items-start">
        <div className="rounded-[0_1rem_1rem_0] mt-10 bg-emerald-50 w-10 shadow-lg h-32">
            <h2 className="-rotate-90 text-nowrap mt-8 font-bold text-2xl">
                آزمون {info.n}
            </h2>
        </div>
        <div className="flex flex-col"><div className={"flex flex-col w-96 h-72 rounded-2xl shadow-lg "+(info.grade===6?" bg-indigo-50 ":" bg-orange-50 ")}>
        <Image src={info.grade===6?examPosterSixth:examPosterNineth} className="object-cover w-96 h-48 rounded-[1rem_1rem_0_0] object-top shadow-lg" alt=""/>
        <div className="flex-col flex justify-evenly text-xl h-full items-center text-slate-500 font-bold">
            <div className="flex gap-5 w-fit">
                <h1>زمان آزمون:</h1>
                <h2>{info.duration} دقیقه</h2>
            </div>
            <div className="flex gap-5 w-fit">
                <h1>تعداد سوالات:</h1>
                <h2>{info.count} تا</h2>
            </div>
        </div></div>
        <div className={"text-2xl text-white w-40 rounded-[0_0_1rem_1rem] shadow-lg py-3 text-center mx-auto "+(info.grade===6?" bg-indigo-400 ":" bg-orange-400 ")}>
            <Link href={`exam/${info.id}`}>شروع آزمون</Link>
        </div>
        </div>
    </div>)
}