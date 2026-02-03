import clsx from 'clsx';
import { CheckIcon } from '@heroicons/react/20/solid';
export default function Subscriptions() {
	const boxesInfo = [
		{
			type: 3,
			info: ['دسترسی کامل از ابزارهای سایت', 'حذف تبلیغات'],
			duration: '1 ماه',
			price: '---',
		},
		{
			type: 1,
			info: ['دسترسی کامل به ابزارهای سایت', 'حذف تبلیغات'],
			duration: '3 ماه',
			price: '---',
		},
		{
			type: 2,
			info: ['دسترسی کامل به ابزارهای سایت', 'حذف تبلیغات'],
			duration: '2 ماه',
			price: '---',
		},
	];
	return (<>
		<div className="flex flex-row flex-wrap gap-10  justify-center">
		{boxesInfo.map((i, index)=>{
			return (
				<div key={'subscription-box-' + index} className={clsx(
				'w-64 h-72 rounded-2xl shadow-md overflow-clip flex flex-col justify-between pb-5',
				{ 'bg-amber-600': i.type == 1,
				 'bg-rose-500': i.type == 2,
				 'bg-sky-100': i.type == 3,
				}
				)}>
					<h1 className="text-center w-full font-bold  text-xl mix-blend-hard-light bg-gray-400 pt-4 pb-2 shadow-xs">{i.type == 1 ? 'اشتراک عقیق' : i.type == 2 ? 'اشتراک یاقوت' : 'اشتراک الماس'}</h1>
						<div className="">{i.info.map((n, nIndex)=>{return <p key={'description-' + nIndex}><CheckIcon className="mx-1 size-5 inline-block text-emerald-400"/>{n}</p>;})}</div>
							<div><button className="mix-blend-luminosity green-button w-5/6 mx-auto block">{i.price}</button></div>
				</div>);
		})}
		</div>
	</>);
}
