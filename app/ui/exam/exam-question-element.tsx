'use client'
import Image from 'next/image'
import circleIcon from '@/public/icons/circle.svg'
import noIcon from '@/public/icons/no.svg'
import minus from '@/public/icons/minus.svg'
import { useEffect, useState } from 'react'
export default function ExamQuestionElement({n, src, filter}:{n:number, src:string, filter:number}) {
    const [flag, setFlag] = useState(0);
    const [answer, setAnswer] = useState(0);
    const saveStatus = async() => {
        await fetch('/api/save-exam-status', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                question_n: n,
                answer: answer,
                flag: flag,
            }),
        })
    }
    useEffect(() => {
        saveStatus()
    }, [answer, flag])
    return (<>
        {
        (filter===0 || (filter===1 && answer===0) ||(filter===2 && answer!==0) || (filter===3 && flag === 0) || (filter===4 && flag === 1) || (filter===5 && flag === 2) || (filter===6 && flag === 3))
        &&
        (<div className="flex">
            <div className="border-[#31778A] shadow-lg flex flex-col w-10 items-center h-36 py-3 gap-3 bg-[#E8FCFF] rounded-[0_16px_16px_0] mt-5" style={{outline:'solid #31778A'}}>
                <button type='button' title="منفی" onClick={()=>{return flag===1?setFlag(0):setFlag(1)}} className={"size-8 shadow-md border-2 border-[#31778A] hover:bg-red-200 rounded-full " + (flag===1? " bg-red-100 ":' bg-white ')}><Image src={minus} alt=''/></button>
                <button type='button' title="ضربدر" onClick={()=>{return flag===2?setFlag(0):setFlag(2)}} className={"size-8 shadow-md border-2 border-[#31778A] hover:bg-indigo-200 rounded-full " + (flag===2? " bg-indigo-100 ":' bg-white ')}><Image src={noIcon} alt=''/></button>
                <button type='button' title="دایره" onClick={()=>{return flag===3?setFlag(0):setFlag(3)}} className={"size-8 shadow-md border-2 border-[#31778A] hover:bg-amber-200 rounded-full " + (flag===3? " bg-amber-100 ":' bg-white ')}><Image src={circleIcon} className="size-5 mx-auto" alt=''/></button>
            </div>
            <div className="flex flex-col items-center">
                <div className="border-[#31778A] shadow-lg flex relative flex-col min-h-48 border-8 rounded-[30px] overflow-clip">
                    <Image quality={40} alt="عکس سوال آزمون" src={src} width={768} height={480}/>
                </div>
                <div className="shadow-lg items-center flex justify-evenly w-72 h-12 bg-[#E8FCFF] rounded-[0_0_16px_16px] outline-4" style={{outline:'solid #31778A'}}>
                    <button type='button' onClick={()=>{return answer===1?setAnswer(0):setAnswer(1)}} className={"size-10 hover:bg-[#E8FCFF] text-2xl shadow-md border-2 border-[#31778A] rounded-full "+ (answer===1?" bg-[#bbf2fa] ring-2 ring-[#91d1db] ":" bg-white ")}>۱</button>
                    <button type='button' onClick={()=>{return answer===2?setAnswer(0):setAnswer(2)}} className={"size-10 hover:bg-[#E8FCFF] text-2xl shadow-md border-2 border-[#31778A] rounded-full "+ (answer===2?" bg-[#bbf2fa] ring-2 ring-[#91d1db] ":" bg-white ")}>۲</button>
                    <button type='button' onClick={()=>{return answer===3?setAnswer(0):setAnswer(3)}} className={"size-10 hover:bg-[#E8FCFF] text-2xl shadow-md border-2 border-[#31778A] rounded-full "+ (answer===3?" bg-[#bbf2fa] ring-2 ring-[#91d1db] ":" bg-white ")}>۳</button>
                    <button type='button' onClick={()=>{return answer===4?setAnswer(0):setAnswer(4)}} className={"size-10 hover:bg-[#E8FCFF] text-2xl shadow-md border-2 border-[#31778A] rounded-full "+ (answer===4?" bg-[#bbf2fa] ring-2 ring-[#91d1db] ":" bg-white ")}>۴</button>
                </div>
            </div>
        </div>)}</>)
}