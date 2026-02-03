import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

export default function QuestionNumberShowcase({ firstQ, QNow, keys, stateChanger }:{firstQ:number, QNow:number, keys:string, stateChanger:(name: string, value: string|boolean|number|(string|number)[])=> void}) {
    const [left, setLeft] = useState(0);
    const divRef = useRef<HTMLDivElement>(null);
    const spanRef = useRef<HTMLSpanElement>(null);
    useEffect(()=>{
        if (spanRef.current && divRef.current) {
            const offsetRight = divRef.current.clientWidth - spanRef.current.offsetLeft;
            setLeft(offsetRight - 165 - spanRef.current.clientWidth / 2);
        }
    }, [QNow]);

    return (<div className="w-[330px] mx-auto overflow-clip">
        <div ref={divRef} style={{ direction: 'ltr', left: left }} className="relative duration-500 w-fit flex gap-2 items-baseline">
            {
                Array.from({ length: keys.length }, (_, index)=>(<span key={'number-' + index} onClick={()=>{stateChanger('QNow', index + firstQ);}} ref={index + firstQ === QNow ? spanRef : null} className={clsx('font-bold hover:cursor-pointer hover:text-emerald-600 border-b-4 border-emerald-500 w-fit h-fit', {
                    'text-gray-700 border-b-4 text-7xl': index + firstQ === QNow,
                    'text-gray-300 text-5xl border-none': index + firstQ !== QNow
                })}>{index + firstQ * 1}</span>))
            }
            </div>
        </div>);
}
