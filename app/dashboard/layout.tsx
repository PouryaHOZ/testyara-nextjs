import SideNav from '@/app/ui/dashboard/sidenav';
import Metadata from 'next';

export const metadata:Metadata = {
	title: 'داشبورد',
}

export default function Layout ({children} : {children : React.reactNode}){
	return (
		<div className="flex flex-col md:flex-row">
			<div className=" md:w-64 md:inline-block">
			<SideNav/>
			</div>
			<div className="w-full md:inline-block">
			{children}
			</div>
		</div>
	);
}