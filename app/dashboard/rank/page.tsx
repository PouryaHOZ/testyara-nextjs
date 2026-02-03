import { Metadata } from 'next';
import Table from '@/app/ui/dashboard/rank/table';
import Link from 'next/link';
export const metadata:Metadata = {
	title: 'رتبه',
};
export default async function Ranking() {
	return (<>
		<div className="mt-20 mx-5 md:mx-20">
			<div className="">
				<h1 className="text-center md:text-left  text-2xl mb-10 ml-8">رتبه اعضا</h1>
				<Link className="green-button block mx-auto w-fit mb-10" href="./rank/add-info">به لیست اضافه شوید!</Link>
			</div>
			<Table/>
		</div>
	</>);
}
