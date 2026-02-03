'use client';
import { useState } from 'react';
import { RankBox } from './score-calc-box';
import { ArrowsUpDownIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function TarazToRankClient() {
    const [data, setData] = useState({ field: 0, taraz: 0, region: 1 });
    return (<div className="py-20 flex bg-slate-50 flex-col items-center gap-5">
        <h1 className="border-b-4 font-bold text-2xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-xs">تبدیل تراز به رتبه! برای کنکور 1405 و 1404!</h1>
        <Section>
            <div className="flex gap-2 items-center">
            <div className="flex flex-col">
                <h2 className="text-lg font-bold">تراز</h2>
            <Link href="/takhmin/rank-to-taraz"><ArrowsUpDownIcon className="text-emerald-500 size-6"/></Link>
                <h2 className="text-lg font-bold">رتبه</h2>
            </div>
            <div className="flex flex-col items-start gap-4">
            <label>گروه آزمایشی: <select
            className="green-select"
            onChange={(e)=>{
                setData((prev)=>({ ...prev, field: Number(e.target.value) }));
            }}>
                <option value={0}>تجربی</option>
                <option value={1}>ریاضی</option>
                {/*<option value={2}>انسانی</option>*/}
            </select></label>
            <label>سهمیه امتحانی: <select title="سهمیه"
            className="green-select"
            onChange={(e)=>{
                setData((prev)=>({ ...prev, region: Number(e.target.value) }));
            }}>
                <option value={1}>منطقه 1</option>
                <option value={2}>منطقه 2</option>
                <option value={3}>منطقه 3</option>
                <option value={4}>سهمیه 5%</option>
                <option value={5}>سهمیه 25%</option>
            </select></label>
            </div></div>
            <label>تراز: <input placeholder="تراز خود را وارد کنید!"
            className="green-input"
            onChange={(e)=>{
                setData((prev)=>({ ...prev, taraz: Number(e.target.value) }));
            }}/></label>
            <div className="flex gap-2 w-full flex-col justify-evenly flex-wrap">
                <RankBox title="رتبه در کشور" score={data.taraz} field={data.field} type={0}/>
                <RankBox title={'رتبه در ' + (data.region == 1 ? 'منطقه 1' : data.region == 2 ? 'منطقه 2' : data.region == 3 ? 'منطقه 3' : data.region == 4 ? 'سهمیه 5%' : 'سهمیه 25%')} score={data.taraz} field={data.field} type={data.region}/>
            </div>
        </Section>
    </div>);
}

function Section({ children }:{children:React.ReactNode}) {
    return (<div className="rounded-2xl mx-auto w-fit items-center px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">{children}</div>);
}
