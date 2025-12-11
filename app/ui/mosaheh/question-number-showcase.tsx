import clsx from "clsx";
import { useEffect, useRef } from "react";

export default function QuestionNumberShowcase({firstQ, QNow, keys, stateChanger}:{firstQ:number, QNow:number, keys:string, stateChanger:(_name: string,_value: string|boolean|number|(string|number)[])=> void}){
    const divRef = useRef<HTMLDivElement>(null);
    const spanRef = useRef<HTMLSpanElement>(null);
    
    useEffect(()=>{
        if(spanRef.current && divRef.current && divRef.current.parentElement){
            // Scroll the parent (the overflow-x-auto container) to bring the active span into view
            spanRef.current.scrollIntoView({
                behavior: 'smooth',
                inline: 'center', // Align the active element to the center of the visible area
            });
        }
    },[QNow])

    return (<div className="w-full mx-auto overflow-x-auto py-6">
        <div ref={divRef} style={{direction:'ltr'}} className="relative duration-500 w-fit flex gap-2 sm:gap-4 items-baseline">
            {
                Array.from({length:keys.length}, (_,index)=>(<span key={'number-'+index} onClick={()=>{stateChanger('QNow',index+firstQ)}} ref={index+firstQ===QNow?spanRef:null} className={clsx("font-bold hover:cursor-pointer transition-all duration-300 ", {
                    'text-4xl sm:text-5xl md:text-6xl text-emerald-600 border-b-4 border-emerald-500':index+firstQ===QNow,
                    'text-2xl sm:text-3xl md:text-4xl text-gray-400 hover:text-emerald-400':index+firstQ!==QNow
                })}>{index+firstQ*1}</span>))
            }
            </div>
        </div>)
}