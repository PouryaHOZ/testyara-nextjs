import Image from 'next/image'
import BannerBoxes from '@/app/ui/banner-boxes'
import ExamPoster from '@/public/img/exam-poster.jpg'
export default function Home(){
	return(<>
		<div className="w-full h-[30rem] text-5xl overflow-clip">
			<Image alt="" src={ExamPoster} className="h-full relative" style={{objectFit: "cover"}}/>
			<p className="text-center right-1/2 translate-x-1/2 sm:translate-x-0 sm:right-32 md:right-64 top-72 w-80 mx-auto absolute rounded-2xl backdrop-blur-sm shadow-2xl">تست یارا<span className="text-2xl block text-gray-700">قوی و آماده برای هر آزمون</span></p>
		</div>
		<div className="h-min-96 shadow-[0_-40px_30px_30px_hsla(0,100%,100%,1)] mx-auto bg-[linear-gradient(to_right,rgb(209,250,229)_1px,transparent_1px),linear-gradient(to_bottom,rgb(209,250,229)_1px,transparent_1px)] bg-[size:32px_32px] pb-16 pt-5">
			<p className="text-xl text-center md:text-right md:mr-10 before:size-8 before:ml-2 before:top-1 before:relative before:inline-block before:bg-contain mb-2"><Image alt="" className="inline-block ml-2" src="/img/favicon-org.png"height="40" width="40"/>تست یارا با ابزارهای ویژه</p>
			<div className="flex flex-wrap justify-center"><BannerBoxes/></div>
		</div>
	</>)
}