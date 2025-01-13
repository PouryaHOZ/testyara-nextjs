'use client'
import examPosterSixth from '@/public/img/exam-poster-6th-grade.jpg'
import examPosterNineth from '@/public/img/exam-poster-9th-grade.jpg'
import Image from 'next/image'
import { useState } from 'react'
import Popup from '../popup'
import supabase from '@/app/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { nanoid } from 'nanoid'

export default function ExamIntroductionElement({info}:{info: {n: number, duration: number, grade:number, count: number, type:string  } }){
    const [examStartPopup, setExamStartPopup] = useState(false)
    const router = useRouter()
    const createExamClient = async(info: {n: number, duration: number, grade:number, count: number, type:string  })=>{
        try{
        const userId = 0;
        const {data:existingSessions,error:existingSessionsError} = await supabase.from('exam_sessions')
        .select('*')
        .eq('user_id', userId)
        .gt('finishes_at', new Date().toISOString())
        .single();
        console.log(existingSessions,existingSessionsError)
        if(existingSessions && existingSessions.length){
            if (existingSessions[0].type === info.type){
                router.push(`/exam/${existingSessions[0].exam_id}`)
            } else {
                throw 'شما آزمون خود را تمام نکرده اید'
            }
        } else {
            const created_exam_id = nanoid()
            const error = (await supabase.from('exam_sessions').insert([{
                exam_id: created_exam_id,
                user_id: userId,
                type: info.type,
                finishes_at: new Date(new Date().getTime() + info.duration * 60000).toISOString(),
                status:[{}],
            }])).error
            if(error) throw error
            router.push(`/exam/${created_exam_id}`)
        }
        if(existingSessionsError) throw existingSessionsError
        } catch(error){
            console.error(error)
        }
    }
    return (<><div className="flex items-start">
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
            <button onClick={()=>setExamStartPopup(true)}>شروع آزمون</button>
        </div>
        </div>
    </div>
    <Popup show={examStartPopup} setShow={setExamStartPopup}>
        <h1 className="text-xl text-center">مطمئنید می خواهید وارد آزمون شوید؟</h1>
        <h2 className="text-justify">
            بعد شروع آزمون، تایمر شروع می شود و تا پایان آزمون نمی توانید در آزمون دیگری شرکت کنید.
        </h2>
        <div className="flex flex-col items-center gap-2">
            <button onClick={()=>createExamClient(info)} className="bg-emerald-500 text-white rounded-2xl shadow-lg px-4 py-2">ورود به آزمون</button>
            <button onClick={()=>setExamStartPopup(false)} className="bg-red-500 text-white rounded-2xl shadow-lg px-4 py-2">لغو</button>
        </div>
    </Popup>
    </>)
}