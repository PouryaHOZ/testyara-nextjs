'use client'
import InputBox from "@/app/ui/mosaheh/input-box";
import { CheckIcon, XMarkIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

type stateType= {
    beforeAnswer: boolean,
    answerString: string,
    keys: string,
    firstQ: number,
    counter: [number, number, number, string, string, string],
    QNow:number,
}

function OutputHeadingSpan({text, children}:{text:string | number, children?:React.ReactNode}){
    return (<span className={"relative mx-3 text-3xl sm:mx-4 text-emerald-800 inline-block"}>{children}{text}</span>);
}

function OutputHeading({counter}:{counter:stateType['counter']}){
	return (<div
                className={" w-fit text-2xl md:text-3xl border-t-2 border-emerald-200 bg-gradient-to-b from-emerald-100 to-30% to-transparent"}>
		<OutputHeadingSpan text={counter[0]}><CheckIcon className="mb-2 inline-block size-[36px] text-emerald-600"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[1]}><XMarkIcon className="mb-2 inline-block size-[36px] text-red-600"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[2]}>نزده </OutputHeadingSpan>
        <OutputHeadingSpan text={counter[0]+counter[1]+counter[2]}>کل </OutputHeadingSpan>
        <OutputHeadingSpan text={(Math.round(((counter[0]-(counter[1])/3)/(counter[0]+counter[1]+counter[2]))*10000)/100 || 0)+'%'}></OutputHeadingSpan>
	</div>);
}

function OutputBox({firstQ,counter}:{firstQ:number,counter:stateType['counter']}){
	const[state,changeState]=useState({showA:0,showB:0,showBB:0,showC:0});
	const stateChanger = (name: string, value: boolean)=>{
		changeState(values =>{ return {...values, [name]:value}});
	}
	return (
		<details className='font-bold duration-300'>
		    <summary className='text-emerald-800 text-xl'>دیدن جزئیات</summary>
        <div className=" flex flex-col gap-5">
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="text-emerald-900 text-2xl border-b-2 border-emerald-200 w-fit inline-block"><CheckIcon className="mb-2 inline-block size-[36px] text-emerald-600"/>سوالات درست</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showA',!state.showA)}/> نمایش گزینه های زده شده</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[3].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0])+firstQ*1)+(state.showA?": ":'')}<span className={"text-emerald-700 "+(state.showA?"":'hidden')}>{listn[1]}</span></div>})}</div>
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="text-red-900 text-2xl border-b-2 border-red-400 w-fit inline-block"><XMarkIcon className="mb-2 inline-block size-[36px] text-red-600"/>سوالات غلط</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showB',!state.showB)}/> نمایش گزینه های زده شده</label>
                <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showBB',!state.showBB)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[4].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0])+firstQ*1)+(state.showB?": ":'')}<span className={"text-red-700 "+(state.showB?"":'hidden')}>{listn[1]}</span>{state.showBB?' ⇐ ':''}<span className={"text-emerald-700 "+(state.showBB?"":'hidden')}>{listn[2]}</span></div>})}</div>
            <div className="flex gap-6 flex-wrap items-end">
		        <p className="before:content-['◯'] before:text-gray-400 before:ml-1 text-slate-900 text-2xl border-b-2 border-slate-200 w-fit inline-block">سوالات نزده</p>
		        <label><input type='checkbox' className="text-gray-700" onClick={()=>stateChanger('showC',!state.showC)}/> نمایش پاسخ سوالات</label>
            </div>
		    <div className='flex flex-wrap gap-5 text-gray-700 font-bold'>{counter[5].slice(0,-1).split(';').map((list: string,index: number)=>{const listn=list.split(':'); if(listn.length>1) return <div key={index} className='inline-block border-2 rounded-lg text-xl px-2'>{(Number(listn[0])+firstQ*1)+(state.showC?": ":'')}<span className={"text-gray-400 "+(state.showC?"":'hidden')}>{listn[1]}</span></div>})}</div>
        </div>
		</details>
	)
}

function QuestionNumberShowcase({firstQ, QNow, keys, stateChanger}:{firstQ:number, QNow:number, keys:string, stateChanger:(name: string,value: string|boolean|number|(string|number)[])=> void}){
    const [left,setLeft] = useState(0)
    const divRef = useRef<HTMLDivElement>(null);
    const spanRef = useRef<HTMLSpanElement>(null);
    useEffect(()=>{
        if(spanRef.current && divRef.current){
            const offsetRight = divRef.current.clientWidth- spanRef.current.offsetLeft
            setLeft(offsetRight-165-spanRef.current.clientWidth/2)
        }
    },[QNow])

    return (<div className="w-[330px] overflow-clip">
        <div ref={divRef} style={{direction:'ltr',left:left}} className="relative duration-500 w-fit flex gap-2 items-baseline">
            {
                Array.from({length:keys.length}, (_,index)=>(<span key={'number-'+index} onClick={()=>{stateChanger('QNow',index+firstQ)}} ref={index+firstQ===QNow?spanRef:null} className={clsx("font-bold hover:cursor-pointer hover:text-emerald-600 border-b-4 border-emerald-500 w-fit h-fit", {
                    'text-gray-700 border-b-4 text-7xl':index+firstQ===QNow,
                    'text-gray-300 text-5xl border-none':index+firstQ!==QNow
                })}>{index+firstQ*1}</span>))
            }
            </div>
        </div>)
}

export default function Mosaheh(){
    
    

    const [state, changeState]=useState<stateType>({beforeAnswer:true,answerString:'',keys:'',firstQ:1,counter:[0,0,0,'','',''], QNow:1,});
    const calc = ():[number, number, number, string, string, string]=>{
		if (state.answerString==undefined || state.keys==undefined) return state.counter;
		const length = Math.min(state.answerString.length,state.keys.length);
		const   a = state.answerString,
                k = state.keys;
        const calc:stateType['counter']= [0,0,0,'','',''];
		const wrong = (i: string | number,a: string)=>{calc[1]++; calc[4]+=i+':'+a+';'};
		const correct = (i: string | number,a: string)=>{calc[0]++; calc[3]+=i+':'+a+';'};
		const unset = (i: string | number,a: string)=>{calc[2]++; calc[5]+=i+':'+a+';'};
		try {
			for(let i=0;i<length;i++) {
				if(a[i]==='0') unset(i,k[i]);
				else if(a[i]===k[i]) correct(i,a[i]);
				else wrong(i,a[i]+':'+k[i]);
			}
		} catch (error) {
			console.error('calc function error', error);
		}
		return calc;
	}


    useEffect(()=>{
        console.log(calc())
        return stateChanger('counter', calc());
        
        
    },[state.answerString, state.keys]);

    const stateChanger =  (name: string,value: string|boolean|number|(string|number)[])=> changeState(values =>{ return {...values, [name]:value}});
	
    return(<>
    <div className="app-top"/>
    <div className='mt-14 pt-4'>
        <div className="flex flex-col gap-5 absolute w-full justify-center duration-300" style={{opacity:state.beforeAnswer?"100%":"0%",pointerEvents:state.beforeAnswer?"all":"none"}}>
            <InputBox
                oc={(e) => {stateChanger('firstQ',Number(e.target.value||1)); stateChanger('QNow',Number(e.target.value||1)); console.log(Number(e.target.value || 1))}}
                cn='mx-auto'
                ph='شماره اولین سوال'/>
            <InputBox
                oc={(e) => stateChanger('keys',e.target.value)}
                cn='mx-auto'
                ph='کلید'/>
		    <button
                onClick={()=>stateChanger('beforeAnswer',false)}
                className={'mx-auto block duration-300 green-button text-xl'}>تایید</button>
        </div>
        <div style={{opacity:!state.beforeAnswer?"100%":"0%",pointerEvents:!state.beforeAnswer?"all":"none"}} className="flex flex-col gap-10">
            <div className="px-16 w-full duration-300 flex justify-between">
		        <div className='flex gap-10 h-fit'>
		            <button
                       onClick={()=>stateChanger('beforeAnswer',true)}
                        className={' green-button text-xl'}>اصلاح</button>
		            <div className="flex gap-2">
                        {[{title:'1',value:'1'},
                            {title:'2',value:'2'},
                            {title:'3',value:'3'},
                            {title:'4',value:'4'},
                            {title:'نزدن',value:'0'}].map((e,i)=>{
                                return (<button 
                                            key={'button-'+i}
                                            className={clsx("text-2xl text-gray-700 border-4 duration-300 border-slate-300 hover:bg-slate-100 focus:ring-slate-200 focus:ring  rounded-xl hover:cursor-pointer px-2 shadow-sm",
                                                {
                                                    " bg-slate-50 ring ring-slate-200 ":state.answerString[state.QNow-1]===e.value
                                                }
                                            )}
                                            onClick={()=>{const a = state.answerString.split('');
                                            a[state.QNow-1]=e.value;
                                            console.log(a,state.QNow,a[state.QNow-1],state.answerString)
                                            stateChanger('answerString',a.join(''))
                                            if(state.QNow != state.firstQ+state.keys.length-1) stateChanger('QNow',state.QNow*1+1)
                                                else stateChanger('QNow',state.QNow)
                                            }}>{e.title}</button>)
                            })}
                    </div>
		        </div>
                <QuestionNumberShowcase stateChanger={stateChanger} firstQ={state.firstQ} keys={state.keys} QNow={state.QNow}/>
                <OutputHeading counter={state.counter}/>
            </div>
		    <OutputBox counter={state.counter} firstQ={state.firstQ}/>
        </div>
    </div>
    </>)
}