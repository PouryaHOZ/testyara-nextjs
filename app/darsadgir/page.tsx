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
		<div className="app-top"/>
		<div className="flex items-center h-screen">
			<div className="container h-fit mx-auto mt-14">
				<DarsadgirClient/>
			</div>
		</div>
	</>);
}