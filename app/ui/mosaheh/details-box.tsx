'use client';
import { mosahehStateType } from '@/app/lib/definitions';
import { CheckIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';

export default function DetailsBox({ firstQ, counter }:{firstQ:number, counter:mosahehStateType['counter']}) {
	const [state, changeState] = useState({ showA: 0, showB: 0, showBB: 0, showC: 0 });
	const stateChanger = (name: string, value: boolean)=>{
		changeState(values =>{ return { ...values, [name]: value };});
	};
	return (
		<details className='font-bold duration-300'>
		    <summary className='text-emerald-800 text-xl mr-4'>دیدن جزئیات</summary>
        <div className=" flex flex-col gap-5">
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="text-emerald-900 text-2xl border-b-2 border-emerald-200 w-fit inline-block"><CheckIcon className="mb-2 inline-block size-[36px] text-emerald-600"/>سوالات درست</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showA', !state.showA)}/> نمایش گزینه های زده شده</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[3].slice(0, -1).split(';').map((list: string, index: number)=>{const listn = list.split(':'); if (listn.length > 1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0]) + firstQ * 1) + (state.showA ? ': ' : '')}<span className={'text-emerald-700 ' + (state.showA ? '' : 'hidden')}>{listn[1]}</span></div>;})}</div>
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="text-red-900 text-2xl border-b-2 border-red-400 w-fit inline-block"><XMarkIcon className="mb-2 inline-block size-[36px] text-red-600"/>سوالات غلط</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showB', !state.showB)}/> نمایش گزینه های زده شده</label>
                <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showBB', !state.showBB)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[4].slice(0, -1).split(';').map((list: string, index: number)=>{const listn = list.split(':'); if (listn.length > 1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0]) + firstQ * 1) + (state.showB ? ': ' : '')}<span className={'text-red-700 ' + (state.showB ? '' : 'hidden')}>{listn[1]}</span>{state.showBB ? ' ⇐ ' : ''}<span className={'text-emerald-700 ' + (state.showBB ? '' : 'hidden')}>{listn[2]}</span></div>;})}</div>
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="before:content-['◯'] before:text-gray-400 before:ml-1 text-slate-900 text-2xl border-b-2 border-slate-200 w-fit inline-block">سوالات نزده</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showC', !state.showC)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[5].slice(0, -1).split(';').map((list: string, index: number)=>{const listn = list.split(':'); if (listn.length > 1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0]) + firstQ * 1) + (state.showC ? ': ' : '')}<span className={'text-gray-400 ' + (state.showC ? '' : 'hidden')}>{listn[1]}</span></div>;})}</div>
        </div>
		</details>
	);
}
