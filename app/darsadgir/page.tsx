import { Metadata } from "next";
import DarsadgirClient from "../ui/darsadgir/app";

export const metadata:Metadata = {
	title: "محاسبه درصد تست آنلاین و درصد گیری",
	description: "محاسبه درصد تست و درصد گیری آنلاین با 4 روش مختلف، بدون یا با درصد منفی. ابزار مناسب برای انواع آزمون‌ها و تست زنی حرفه‌ای! مناسب برای کنکوری ها!",
	keywords: [
		"درصد گیری",
		"محاسبه درصد",
		"محاسبه درصد تست",
		"درصد گیری تست",
		"درصد تست آنلاین",
		"حساب درصد تست",
		"محاسبه درصد تست آنلاین",
		"محاسبه درصد آنلاین",
		"نحوه محاسبه درصد",
		"درصد گیر آزمون",
		"درصد گیر آنلاین",
	  ],	  
}


export default function Darsadgir(){
	
	return(<>
		<div className="py-12 flex bg-slate-50 flex-col items-center gap-5 min-h-screen">
			<h1 className="border-b-4 font-extrabold text-4xl text-center border-emerald-500 w-full px-4 mx-auto pb-4 mb-10 shadow-sm text-gray-900 text-balance">محاسبه و درصد گیری پیشرفته<br/> با تست یارا!</h1>
			<p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mt-4 leading-relaxed px-4 text-balance">
				با ابزار درصدگیر تست یارا، می‌توانید به سادگی و با چهار روش مختلف، درصد تست‌های خود را محاسبه کنید.
				این ابزار با پشتیبانی از محاسبه درصد با و بدون نمره منفی، به شما کمک می‌کند تا عملکرد خود را در آزمون‌ها و تست‌زنی حرفه‌ای بهبود بخشید.
				مناسب برای دانش‌آموزان کنکوری و هر کسی که به دنبال ارزیابی دقیق نتایج خود است!
			</p>
			<div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg mt-8">
				<DarsadgirClient/>
			</div>
		</div>
	</>);
}