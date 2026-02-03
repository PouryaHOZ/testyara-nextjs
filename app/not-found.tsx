import Link from 'next/link';

export default function NotFound() {
	return (<>
	<div className="app-top"/>
	<div className='-top-14 relative'><div className="container relative top-[50vh] flex-col flex gap-5 -translate-y-1/2 mx-auto">
		<h3 className='text-emerald-800 text-3xl sm:text-4xl text-center md:text-right'>404</h3>
		<h1 className="text-emerald-500 text-4xl sm:text-5xl mb-8 text-center md:text-right">این صفحه وجود ندارد</h1>
		<Link className="text-black text-md sm:text-lg before:content-['→'] before:ml-2 before:text-sm before:inline-block block w-fit mx-auto lg:mx-auto green-button" href='/'>برگشت به صفحه اصلی</Link>
	</div></div>
	</>);
}
