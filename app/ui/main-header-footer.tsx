import Link from 'next/link';
import meOrg from '@/public/img/me-org.jpg'
import {DropdownBttn} from '@/app/ui/nav-button';
import Image from 'next/image';
import LogoB from '@/public/img/logo2-org.png'
import LogoFavicon from '@/public/img/favicon-org.png'
import { dropdownList } from '../lib/data-placeholders';


export function Header(){
		return (<header className="z-50 text-gray-700 font-bold fixed flex items-center w-screen top-0 shadow-md">
		<Link href='/' className="z-40 h-14 relative aspect-[4/3]"><Image fill sizes='75px' src={LogoB} alt="لوگو"/></Link>
		<Link href='/'  className="z-40 absolute h-12 aspect-square right-1/2 translate-x-1/2 invisible sm:visible"><Image src={LogoFavicon} alt="لوگو"/></Link>
		<div className="bg-gradient-to-r from-emerald-100 to-indigo-100 absolute w-full h-14 z-30"/>
		<nav className='w-full flex items-center mr-5'>
			<DropdownBttn child={dropdownList.A} title='ابزارها'/>
			{/*<NavBttn to='/about-us' title='درباره ما'/>*/}
		</nav>
  </header>)
}

export function Footer(){
	return (<footer className="z-50 font-bold bg-gradient-to-t from-white from-60% to-teal-100 flex flex-col justify-center items-center relative h-32 w-screen border-t-2 border-solid border-gray-300 bg-white box-content">
		<div className='m-4'>
			{/*<NavBttn to='/about-us' title='درباره ما'/>
			<NavBttn to='/contact-us' title='تماس با ما'/>
			<NavBttn to='/contribute' title='همکاری'/>*/}
			<Image alt="" className='inline-block aspect-square w-10 sm:inline-block mr-16' src={LogoFavicon}/>
		</div>
		<p className='border-t-2 border-solid w-3/4 text-center p-2 border-gray-300'>&copy;{new Date().getFullYear()} تست یارا</p>
		<p className="text-md text-slate-500 flex gap-1 items-center">طراحی و توسعه <span className="text-black">پوریا حبیب اله زاده</span><Image src={meOrg} alt='' className="size-12 rounded-full"/></p>
	</footer>);
}