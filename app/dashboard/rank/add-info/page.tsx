import {Metadata} from 'next';
import Form from '@/app/ui/dashboard/rank/add-info-form'
export const metadata:Metadata = {
	title: 'ورود اطلاعات',
}
export default async function AddInfo(){
	return(<>
		<div className="mt-10 mx-auto px-4 w-full max-w-2xl rounded-2xl overflow-clip shadow-md md:px-0">
			<Form/>
		</div>
	</>)
}