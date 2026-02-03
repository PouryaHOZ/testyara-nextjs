import Link from 'next/link';
import meOrg from '@/public/img/me-org.jpg';
import { DropdownBttn } from '@/app/ui/nav-button';
import Image from 'next/image';
import Logo from '@/public/img/logo.png';
import { dropdownList } from '../lib/data-placeholders';

export function Header() {
		return (<header className="z-50 text-gray-700 h-[54px] font-bold fixed flex items-center w-full top-0 shadow-md">
		<Link href='/' className="z-40 h-[54px] absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-50"><Image width={54} height={54} fetchPriority='high' loading='eager' src={Logo} alt="لوگو"/></Link>
		<div className="bg-linear-to-r from-emerald-100 to-indigo-100 absolute w-full h-[54px] z-30"/>
		<nav className='flex-1 flex items-center mr-5'>
			<DropdownBttn child={dropdownList.A} title='ابزارها'/>
			{/*<NavBttn to='/about-us' title='درباره ما'/>*/}
		</nav>
  </header>);
}

export function Footer() {
	return (<footer className="z-50 font-bold bg-linear-to-t from-white from-60% to-teal-100 flex flex-col justify-center items-center relative h-36 w-full border-t-2 border-solid border-gray-300 bg-white">
		<div className='m-4'>
			{/*<NavBttn to='/about-us' title='درباره ما'/>
			<NavBttn to='/contact-us' title='تماس با ما'/>
			<NavBttn to='/contribute' title='همکاری'/>*/}
			<Image alt="تست یارا" className='aspect-square w-12' width={48} height={48} src={Logo}/>
		</div>
		<p className='border-t-2 border-solid w-3/4 text-center p-2 border-gray-300'>&copy;{new Date().getFullYear()} تست یارا</p>
		<p className="text-md text-slate-500 flex gap-1 items-center">طراحی و توسعه <Link target="_blank" rel="noopener" href="https://www.linkedin.com/in/pourya-hoz" className="text-black">پوریا حبیب اله زاده</Link><Image src={meOrg} width={48} height={48} alt='' className="size-12 rounded-full"/></p>
	</footer>);
}
