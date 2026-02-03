import SideNav from '@/app/ui/dashboard/sidenav';
import type { Metadata } from 'next/types';

export const metadata:Metadata = {
	title: 'داشبورد',
};

export default function Layout({ children } : {children : React.ReactNode}) {
	return (
		<div className="flex flex-col md:flex-row">
			<div className=" md:w-48 md:inline-block">
			<SideNav/>
			</div>
			<div className="flex-1 md:inline-block">
			{children}
			</div>
		</div>
	);
}
