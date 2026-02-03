'use client';

import { HomeIcon, NumberedListIcon, ShoppingCartIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function NavLinks() {
  	const pathname = usePathname();
	const links = [
		{ name: 'داشبورد', href: '/dashboard', icon: HomeIcon },
		{ name: 'رتبه', href: '/dashboard/rank', icon: NumberedListIcon },
		{ name: 'فروشگاه', href: '/dashboard/shop', icon: ShoppingCartIcon },
	];
  return (
    <>
			{links.map(info =>{
				const LinkIcon = info.icon;
				return (<Link key={info.name} className={clsx(
				'dashboard-button md:pr-4 flex flex-col md:flex-row items-center',
				{ 'text-indigo-600': pathname === info.href }
				)} href={info.href}><LinkIcon className="size-6 inline-block md:ml-2"/>{info.name}</Link>);
			})}
    </>
  );
}
