import {Metadata} from 'next';
import Link from 'next/link';
import Form from '@/app/ui/rank/add-info-form'
export const metadata:Metadata = {
	title: 'ورود اطلاعات',
}
export default async function AddInfo(){
	return(<>
		<div className="mt-10 mx-5 md:mx-20 rounded-2xl overflow-clip shadow-md">
			<Form/>
		</div>
	</>)
}