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
		<div className="flex flex-col bg-slate-100 items-center gap-20 justify-center h-screen">
			<h1 className="mx-auto w-fit font-bold text-2xl border-b-4 pb-2 text-center border-emerald-500">محاسبه و درصد گیری پیشرفته<br/> با تست یارا!</h1>
			<div className="border-2 h-fit bg-white w-fit rounded-2xl shadow-lg px-4 py-2 mx-auto">
				<DarsadgirClient/>
			</div>
		</div>
	</>);
}