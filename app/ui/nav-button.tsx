'use client';
import Link from 'next/link';
import { useState, useRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { dropdownItem } from '@/app/lib/definitions';

export function NavBttn({ cn, to, title, id, onClick }: {cn?: string, to: string, title: string, id?: string, onClick?: () => void}) {
	return <Link className={'z-40 hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200 ' + cn} href={to} onClick={onClick} id={id}>{title}</Link>;
}

export function DropdownBttn(
    { title, child }:
    {title:string, child: dropdownItem[] | undefined}) {

	const [isDown, setIsDown] = useState(false);
    const divRef = useRef<HTMLDivElement>(null);
    const bttnRef = useRef<HTMLButtonElement>(null);

	return (<>
	<button ref={bttnRef}
        onMouseOver={()=>{setIsDown(true);}}
        onMouseLeave={()=>{setIsDown(false);}}
        className="z-40 hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200">
            {title}
            <ChevronDownIcon className="size-4 inline-block sm:mr-0.5"/>
    </button>

	<div ref={divRef}
        onMouseOver={()=>{setIsDown(true);}}
        onMouseLeave={()=>{setIsDown(false);}}
        style={{ top: isDown ? '3.5rem' : divRef.current ? (-1 * divRef.current.clientHeight + 'rem') : '-60rem', left: (bttnRef.current && divRef.current ? bttnRef.current.offsetLeft + bttnRef.current.clientWidth - divRef.current.clientWidth : '') }}
        className='block w-fit gap-2 bg-sky-50 max-h-64 hover:top-14 absolute border-solid border-2 duration-1000 to-20% p-2'>
            {child && child.map((e, i) => {

                    return <Link key={i} className='link duration-200 hover:text-emerald-500 block my-1' href={e.href ? e.href : ''}>
                        {e.title}
                    </Link>;
				})}
    </div>
	</>);
}
