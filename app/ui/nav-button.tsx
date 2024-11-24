'use client'
import Link from 'next/link';
import {useState} from 'react';
import {chevronDownIcon} from '@heroicons/react/24/outline'
import {clsx} from 'clsx';
export function NavBttn(props){
	return <Link className={"z-40 hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200 "+props.cn} href={props.to} onClick={props.onClick} id={props.id}>{props.title}</Link>
}
export function Dropdown(props){
	const [isDown, setIsDown]=useState('0');
	
	return(<>
	<button onMouseOver={()=>{setIsDown('1')}} onMouseLeave={()=>{setIsDown('0')}} className="z-40 hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200 after:content-['⮟'] after:mr-1">{props.title}</button>
	<div type="navList" onMouseOver={()=>{setIsDown('1')}} onMouseLeave={()=>{setIsDown('0')}} id={"navList"+props.id} style={{top:isDown=='1'?'3.5rem':'-3.5rem'}} className='hover:top-14 fixed border-solid border-2 w-fit h-fit duration-1000 bg-gradient-to-b from-teal-100 to-white to-20% pt-2'>{props.list.map((list,index)=>{return <Link className='block hover:text-emerald-500 duration-200' href={list.link}>{list.name}</Link>})}</div>
	</>);
}