'use client'
import {ArrowRightStartOnRectangleIcon} from '@heroicons/react/20/solid'
import Link from 'next/link';
import Image from 'next/image';
import { signOut } from 'next-auth/react';
import NavLinks from '@/app/ui/dashboard/nav-links'
import Logo from '@/public/icons/site/web-app-manifest-512x512.png'
export default function SideNav(){

	return(
	<div className="flex md:flex-col font-bold border-l-gray-300 border-l-2 border-solid md:h-screen md:gap-20 shadow-lg justify-between">
		<Link className="w-24 flex items-center md:w-full md:h-auto bg-indigo-50 px-3 py-2 md:py-5" href='/'><Image alt="تست یارا" className="mx-auto" src={Logo} width={120} height={120}/></Link>
		<div className="bg-linear-to-r w-full from-emerald-100 to-indigo-50 md:from-white md:to-white flex flex-row md:flex-col justify-center gap-10">
			<NavLinks/>
		</div>
			<button onClick={()=>signOut()} type="submit" className="flex w-20 md:w-full flex-col justify-center items-center px-1 md:block text-sm md:text-lg active:text-emerald-300 hover:text-emerald-700 active:bg-emerald-700 bg-emerald-100 py-5">
				<ArrowRightStartOnRectangleIcon className="size-2/3 md:size-6 inline-block ml-2"/><span className="collapse md:visible">خروج</span></button>
	</div>)
}