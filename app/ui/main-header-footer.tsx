'use client'
import Link from 'next/link';
import meOrg from '@/public/img/me-org.jpg'
import {DropdownBttn} from '@/app/ui/nav-button';
import Image from 'next/image';
import LogoB from '@/public/img/logo.png'
import {dropdownList} from '../lib/data-placeholders';
import { IconButton } from "./icon-button"; // Corrected import path
import { useState } from "react";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

		return (
			<header className="z-50 bg-linear-to-r from-emerald-100 to-indigo-100 fixed w-screen top-0 shadow-md transition-all duration-300">
				<div className="container mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
					<Link href='/' className="flex items-center space-x-2">
						<Image width={54} height={54} fetchPriority='high' loading='eager' src={LogoB} alt="لوگو" className="flex-shrink-0" />
					</Link>
					<nav className='hidden md:flex items-center space-x-4 lg:space-x-6 text-gray-700 font-medium'>
						<DropdownBttn child={dropdownList.A} title='ابزارها' />
						<Link href='/blog' className="hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200">وبلاگ</Link>
						{/* Add more desktop navigation links here */}
					</nav>
					<div className="hidden md:flex items-center space-x-4">
						{/* E.g., Login/Signup buttons or user avatar */}
						<button className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors duration-200">ورود / ثبت‌نام</button>
					</div>
					<div className="md:hidden flex items-center">
						{/* Mobile menu button */}
						<IconButton icon="menu" aria-label="منوی اصلی" onClick={toggleMobileMenu} />
					</div>
				</div>
				<div className={`md:hidden absolute top-16 left-0 w-full bg-linear-to-r from-emerald-100 to-indigo-100 shadow-lg py-2 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'}`}>
					<nav className="flex flex-col items-center space-y-2 py-4 text-gray-700 font-medium">
						<DropdownBttn child={dropdownList.A} title='ابزارها' />
						<Link href='/blog' className="hover:text-emerald-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200">وبلاگ</Link>
						{/* Add more mobile navigation links here */}
						<button className="px-4 py-2 bg-emerald-500 text-white rounded-md w-full max-w-xs hover:bg-emerald-600 transition-colors duration-200 mt-4">ورود / ثبت‌نام</button>
					</nav>
				</div>
			</header>
		);
}

export function Footer(){
	return (<footer className="z-50 font-bold bg-linear-to-t from-white from-60% to-teal-100 flex flex-col justify-center items-center relative h-36 w-screen border-t-2 border-solid border-gray-300 bg-white box-content">
		<div className='m-4 flex gap-4'>
			<Link href="https://forms.gle/your-feedback-form-link" target="_blank" rel="noopener" className="text-gray-700 hover:text-emerald-500">ارسال بازخورد</Link>
			{/*<NavBttn to='/about-us' title='درباره ما'/>
			<NavBttn to='/contact-us' title='تماس با ما'/>
			<NavBttn to='/contribute' title='همکاری'/>*/}
			<Image alt="" className='aspect-square w-12' width={48} height={48} src={LogoB}/>
		</div>
		<p className='border-t-2 border-solid w-3/4 text-center p-2 border-gray-300'>&copy;{new Date().getFullYear()} تست یارا</p>
		<p className="text-md text-slate-500 flex gap-1 items-center">طراحی و توسعه <Link target="_blank" rel="noopener" href="https://www.linkedin.com/in/pourya-hoz" className="text-black">پوریا حبیب اله زاده</Link><Image src={meOrg} width={48} height={48} alt='' className="size-12 rounded-full"/></p>
	</footer>);
}