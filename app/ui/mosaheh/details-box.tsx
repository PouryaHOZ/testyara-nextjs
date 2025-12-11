'use client'
import { mosahehStateType } from "@/app/lib/definitions";
import { CheckIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { useState } from "react";

export default function DetailsBox({firstQ,counter}:{firstQ:number,counter:mosahehStateType['counter']}){
	const[state,changeState]=useState({showA:0,showB:0,showBB:0,showC:0});
	const stateChanger = (name: string, value: boolean)=>{
		changeState(values =>{ return {...values, [name]:value}});
	}
	return (
		<details className='rounded-2xl mx-auto px-4 w-[90%] max-w-2xl gap-5 flex flex-col py-5 border-2 bg-white shadow-lg font-bold duration-300 relative z-10 md:px-6'>
		    <summary className='text-emerald-700 text-xl md:text-2xl font-bold cursor-pointer hover:text-emerald-800 transition-colors duration-200 py-2 text-balance'>دیدن جزئیات</summary>
        <div className=" flex flex-col gap-5 pt-4 border-t-2 border-gray-100">
            <div className="flex flex-wrap gap-4 items-end justify-center sm:justify-start">
		        <p className="text-emerald-800 text-xl md:text-2xl font-bold w-fit inline-block text-balance"><CheckIcon className="mb-2 inline-block size-[36px] text-emerald-600"/>سوالات درست</p>
		        <label className="text-gray-700 text-sm md:text-base cursor-pointer text-balance"><input type='checkbox' className="text-emerald-600 focus:ring-emerald-500 mr-1" onClick={()=>stateChanger('showA',!state.showA)}/> نمایش گزینه های زده شده</label>
            </div>
		    <div className='flex flex-wrap gap-2 text-gray-700 font-medium justify-center sm:justify-start'>{counter[3].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border border-gray-200 rounded-md text-sm px-2 py-0.5 shadow-sm bg-gray-50'>{(Number(listn[0])+firstQ*1)+(state.showA?": ":'')}<span className={"text-emerald-700 font-bold "+(state.showA?"":'hidden')}>{listn[1]}</span></div>})}</div>
            <div className="flex flex-wrap gap-4 items-end justify-center sm:justify-start mt-4">
		        <p className="text-red-800 text-xl md:text-2xl font-bold w-fit inline-block text-balance"><XMarkIcon className="mb-2 inline-block size-[36px] text-red-600"/>سوالات غلط</p>
		        <label className="text-gray-700 text-sm md:text-base cursor-pointer text-balance"><input type='checkbox' className="text-emerald-600 focus:ring-emerald-500 mr-1" onClick={()=>stateChanger('showB',!state.showB)}/> نمایش گزینه های زده شده</label>
                <label className="text-gray-700 text-sm md:text-base cursor-pointer text-balance"><input type='checkbox' className="text-emerald-600 focus:ring-emerald-500 mr-1" onClick={()=>stateChanger('showBB',!state.showBB)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-2 text-gray-700 font-medium justify-center sm:justify-start'>{counter[4].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border border-gray-200 rounded-md text-sm px-2 py-0.5 shadow-sm bg-gray-50'>{(Number(listn[0])+firstQ*1)+(state.showB?": ":'')}<span className={"text-red-700 font-bold "+(state.showB?"":'hidden')}>{listn[1]}</span>{state.showBB?' ⇐ ':''}<span className={"text-emerald-700 font-bold "+(state.showBB?"":'hidden')}>{listn[2]}</span></div>})}</div>
            <div className="flex flex-wrap gap-4 items-end justify-center sm:justify-start mt-4">
		        <p className="before:content-['\25CF'] before:text-gray-400 before:ml-1 text-slate-800 text-xl md:text-2xl font-bold w-fit inline-block text-balance">سوالات نزده</p>
		        <label className="text-gray-700 text-sm md:text-base cursor-pointer text-balance"><input type='checkbox' className="text-emerald-600 focus:ring-emerald-500 mr-1" onClick={()=>stateChanger('showC',!state.showC)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-2 text-gray-700 font-medium justify-center sm:justify-start'>{counter[5].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border border-gray-200 rounded-md text-sm px-2 py-0.5 shadow-sm bg-gray-50'>{(Number(listn[0])+firstQ*1)+(state.showC?": ":'')}<span className={"text-emerald-700 font-bold "+(state.showC?"":'hidden')}>{listn[1]}</span></div>})}</div>
        </div>
		</details>
	)
}