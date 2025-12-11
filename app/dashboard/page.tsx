import {UserCircleIcon } from '@heroicons/react/24/solid'
import Image from 'next/image';
import Link from 'next/link';
export default function Dashboard(){
	const links = {
		A:[
			{image:'/img/darsadgir.png',href:'/darsadgir'},
			{image:'/img/takhmin-taraz.png',href:'/takhmin-taraz'},
			{image:'/img/shabih-saz-jalaseh.png',href:'/shabih-saz-jalaseh'},
			{image:'/img/mosaheh.png',href:'/mosaheh'},
		]
	}
	return(<>
		<div className=''>
			<div className="flex flex-col items-center md:flex-row-reverse gap-8 md:gap-16 justify-center mt-16 shadow-sm pb-10">
				<UserCircleIcon className="rounded-[100%] shadow-sm size-32"/>
				<div className="flex flex-col items-center justify-center w-fit">
					<p className='text-xl text-indigo-600 font-bold text-balance'>نام، نام خانوادگی</p>
					<p className='text-lg text-emerald-600 text-balance'>رشته</p>
					<p className='text-lg text-emerald-600 text-balance'>پایه</p>
				</div>
			</div>
		</div>
		<div className="flex flex-col md:flex-row-reverse gap-5 justify-center md:justify-start md:ml-5 items-center mt-10">
			<p className="text-2xl mr-6 text-balance">ابزارها</p>
			<div className="flex flex-row-reverse flex-wrap gap-5 justify-center">
			{links.A.map((info)=>{
				return <Link key={info.href} href={info.href} className="w-48 sm:w-56 md:w-48 lg:w-56"><Image className="h-36 w-full rounded-xl shadow-md" src={info.image} height="800" width="450" style={{objectFit: "cover"}} alt="darsadgir"/> </Link>})
				}
			</div>
		</div>
	</>)
}