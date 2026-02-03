import Link from 'next/link';
import Image from 'next/image';
import Darsadgir from '@/public/img/darsadgir.png';
import TakhminTaraz from '@/public/img/takhmin-taraz.png';
import Mosaheh from '@/public/img/mosaheh.png';
import ShabihSazJalaseh from '@/public/img/shabih-saz-jalaseh.png';
export default function BannerBoxes() {
	const links = {
		A: [
			{ image: Darsadgir, href: '/darsadgir' },
			{ image: TakhminTaraz, href: '/takhmin' },
			{ image: ShabihSazJalaseh, href: '/shabih-saz-jalaseh' },
			{ image: Mosaheh, href: '/mosaheh' },
		]
	};
	return (<>
		<div className="flex flex-col md:flex-row-reverse gap-5 justify-center md:justify-start md:ml-5 items-center mt-10">
		{links.A.map((info)=>{
			return <Link key={info.href} href={info.href} className="w-48 h-36 relative"><Image fill className="h-36 w-48 rounded-xl shadow-md" sizes="12rem" src={info.image} style={{ objectFit: 'cover' }} alt="darsadgir"/> </Link>;})
		}
		</div>
	</>);
}
