import Subscriptions from '@/app/ui/dashboard/shop/subscriptions';
export default function shop() {
	return (<div className="flex flex-col items-center">
		<h1 className="text-2xl mt-10 mb-5 font-bold ">صفحه فروشگاه</h1>
		<div className="mx-auto block"><Subscriptions/></div>
	</div>);
}
