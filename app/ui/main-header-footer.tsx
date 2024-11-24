'use client';

import Link from 'next/link';
import {NavBttn, Dropdown} from '@/app/ui/nav-button';
import Image from 'next/image';
import { usePathname } from 'next/navigation'
import LogoB from '@/public/img/logo2-org.png'
import LogoFavicon from '@/public/img/favicon-org.png'
import { AuthProvider } from "@/app/ui/provider";
import LogBtn from "@/app/ui/login-btn";


export function Header(){
	const dropdownList={
		A:[{
			name:"مصحح",
			link:'/mosaheh',
		},{
			name:"تخمین تراز",
			link:'/takhmin-taraz',
		},{
			name:"درصدگیر",
			link:'/darsadgir',
		},{
			name:"شبیه ساز جلسه",
			link:'/shabih-saz-jalaseh'
		}]};
		
		
		const pathname = usePathname().split('/')[1]
		return (<>{pathname !== "dashboard" && <header className="z-50 fixed flex items-center w-screen top-0 shadow-sm">
		<Link href='/' className="z-40 h-14 aspect-[4/3]"><Image src={LogoB} alt="لوگو"/></Link>
		<Link href='/'  className="z-40 absolute h-12 aspect-square right-1/2 translate-x-1/2 invisible sm:visible"><Image src={LogoFavicon} alt="لوگو"/></Link>
		<div className="bg-gradient-to-r from-emerald-100 to-indigo-100 absolute w-full h-14 z-30 bg-white"/>
		<AuthProvider>
			<LogBtn/>
		</AuthProvider>
		<nav className='w-full flex items-center mr-5'>
			<Dropdown list={dropdownList.A} title='ابزارها' id='A'/>
			<NavBttn to='/about-us' title='درباره ما'/>
		</nav>
  </header>}</>)
}

export function Footer(){
	const pathname = usePathname().split('/')[1];
	return (<>{pathname !== "dashboard" && <footer className="z-50 bg-gradient-to-t from-white from-60% to-teal-100 flex flex-col justify-center items-center relative h-32 w-screen border-t-2 border-solid border-gray-300 bg-white box-content">
		<div className='m-4'>
			<NavBttn to='/about-us' title='درباره ما'/>
			<NavBttn to='/contact-us' title='تماس با ما'/>
			<NavBttn to='/contribute' title='همکاری'/>
			<Image className='inline-block aspect-square w-10 hidden sm:inline-block mr-16' src={LogoFavicon}/>
		</div>
		<p className='border-t-2 border-solid w-3/4 text-center p-2 border-gray-300'>&copy;{new Date().getFullYear()} تست یارا</p>
	</footer>}</>);
}