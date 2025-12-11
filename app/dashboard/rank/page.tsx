import {Metadata} from 'next';
import Table from '@/app/ui/dashboard/rank/table';
import Link from 'next/link';
export const metadata:Metadata = {
	title: 'رتبه',
}
export default async function Ranking(){
	return(<>
		<div className="mt-20 mx-auto px-4 w-full max-w-4xl md:px-0">
			<div className="">
				<h1 className="text-center text-2xl mb-10 text-balance md:text-left">رتبه اعضا</h1>
				<Link className="green-button block mx-auto w-full max-w-xs mb-10" href="./rank/add-info">به لیست اضافه شوید!</Link>
			</div>
			<Table/>
		</div>
	</>)
}