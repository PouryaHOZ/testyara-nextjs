import Link from 'next/link';
import meOrg from '@/public/img/me-org.jpg'
import {DropdownBttn} from '@/app/ui/nav-button';
import Image from 'next/image';
import LogoB from '@/public/img/logo2-org.png'
import LogoFavicon from '@/public/img/favicon-org.png'
import { dropdownList } from '../lib/data-placeholders';


export function Header(){
		return (<header className="z-50 text-gray-700 font-bold fixed flex items-center w-screen top-0 shadow-md">
		<Link href='/' className="z-40 w-[72px] h-[54px] relative aspect-4/3"><Image width={72} height={54} fetchPriority='high' loading='eager' src={LogoB} alt="لوگو"/></Link>
		<Link href='/'  className="z-40 absolute h-12 aspect-square right-1/2 translate-x-1/2 invisible sm:visible"><Image fetchPriority='high' loading='eager' width={48} height={48} src={LogoFavicon} alt="لوگو"/></Link>
		<div className="bg-linear-to-r from-emerald-100 to-indigo-100 absolute w-full h-[54px] z-30"/>
		<nav className='w-full flex items-center mr-5'>
			<DropdownBttn child={dropdownList.A} title='ابزارها'/>
			{/*<NavBttn to='/about-us' title='درباره ما'/>*/}
		</nav>
  </header>)
}

export function Footer(){
	return (<footer className="z-50 font-bold bg-linear-to-t from-white from-60% to-teal-100 flex flex-col justify-center items-center relative h-36 w-screen border-t-2 border-solid border-gray-300 bg-white box-content">
		<div className='m-4'>
			{/*<NavBttn to='/about-us' title='درباره ما'/>
			<NavBttn to='/contact-us' title='تماس با ما'/>
			<NavBttn to='/contribute' title='همکاری'/>*/}
			<Image alt="" className='aspect-square w-12' width={48} height={48} src={LogoFavicon}/>
		</div>
		<p className='border-t-2 border-solid w-3/4 text-center p-2 border-gray-300'>&copy;{new Date().getFullYear()} تست یارا</p>
		<p className="text-md text-slate-500 flex gap-1 items-center">طراحی و توسعه <Link target="_blank" rel="noopener" href="https://www.linkedin.com/in/pourya-hoz" className="text-black">پوریا حبیب اله زاده</Link><Image src={meOrg} width={48} height={48} alt='' className="size-12 rounded-full"/></p>
	</footer>);
}