'use client'
import { useState } from "react"
import { ArrowsUpDownIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import { rankToTaraz } from "@/app/lib/taraz-to-rank"

export default function RankToTarazClient(){
    const [data, setData] = useState({field:0,rank:0,region:1})
    return(<div className="py-12 flex bg-slate-50 flex-col items-center gap-5 min-h-screen px-4">
        <h1 className="border-b-4 font-bold text-2xl text-center border-emerald-400 w-full mx-auto pb-2 shadow-xs text-balance">تبدیل رتبه به تراز! برای کنکور 1405 و 1404!</h1>
        <Section>
            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
            <div className="flex flex-col items-center sm:items-start">
                <h2 className="text-lg font-bold text-balance">رتبه</h2>
            <Link href="/takhmin/taraz-to-rank"><ArrowsUpDownIcon className="text-emerald-500 size-6"/></Link>
                <h2 className="text-lg font-bold text-balance">تراز</h2>
            </div>
            <div className="flex flex-col items-start gap-4">
            <label className="text-balance">گروه آزمایشی: <select
            className="green-select w-full max-w-xs"
            onChange={(e)=>{
                setData((prev)=>({...prev,field:Number(e.target.value)}))
            }}>
                <option value={0}>تجربی</option>
                <option value={1}>ریاضی</option>
                {/*<option value={2}>انسانی</option>*/}
            </select></label>
            <label className="text-balance">سهمیه امتحانی: <select title="سهمیه"
            className="green-select w-full max-w-xs"
            onChange={(e)=>{
                setData((prev)=>({...prev,region:Number(e.target.value)}))
            }}>
                <option value={1}>منطقه 1</option>
                <option value={2}>منطقه 2</option>
                <option value={3}>منطقه 3</option>
                <option value={4}>سهمیه 5%</option>
                <option value={5}>سهمیه 25%</option>
            </select></label>
            </div></div>
            <label className="text-balance">رتبه: <input placeholder="تراز خود را وارد کنید!"
            className="green-input w-full max-w-xs"
            onChange={(e)=>{
                setData((prev)=>({...prev,rank:Number(e.target.value)}))
            }}/></label>
            <div className="flex gap-2 w-full flex-col justify-evenly flex-wrap">
                <TarazBox title="تراز تخمینی" rank={data.rank} field={data.field} region={data.region}/>
            </div>
        </Section>
    </div>)
}

function Section({children}:{children:React.ReactNode}){
    return(<div className="rounded-2xl mx-auto w-full max-w-2xl items-center px-4 sm:px-6 md:px-8 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">{children}</div>)
}
export function TarazBox({title,rank,field,region}:{title:string,rank:number,field:number,region:number}){
    const taraz=Number(rankToTaraz(rank,field,region))
    return(<div className="flex flex-col flex-1 items-center w-full font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">{title}</h1>
        <div className="w-full px-4 flex gap-1">
            <div className="flex flex-1 text-center flex-col gap-1">
                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{taraz?taraz+300:'---'}</span>
            </div>
            <div className="flex flex-1 text-center flex-col gap-1">
                <p className="text-sm text-amber-500">منطقی</p>
                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{taraz?taraz:'---'}</span>
            </div>
            <div className="flex flex-1 text-center flex-col gap-1">
                <p className="text-sm text-red-500">بدبینانه</p>
                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{taraz?taraz-300:'---'}</span>
            </div>
        </div>
    </div>)
}