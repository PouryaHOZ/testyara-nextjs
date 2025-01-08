import { Metadata } from "next";
import DarsadgirClient from "../ui/darsadgir/app";

export const metadata:Metadata = {
	title: "درصدگیر",
	description: "با درصدگیر تست یارا، درصد خود را با 4 روش مختلف محاسبه کنید: کل - درست غلط، کل درست نزده، کل غلط نزده و درست غلط نزده. همچنین می‌توانید درصد خطا و میزان پاسخگویی خود را مشاهده کنید و انتخاب کنید که محاسبه با یا بدون نمره منفی انجام شود. ابزاری دقیق برای تجزیه و تحلیل عملکرد در هر نوع آزمون.",
	keywords: [
		"درصدگیر",
		"محاسبه درصد",
		"درصد نمرات",
		"محاسبه درصد با نمره منفی",
		"درصد خطا",
		"میزان پاسخگویی",
		"آزمون آنلاین",
		"محاسبه با روش‌های مختلف",
		"تحلیل عملکرد آزمون",
		"ابزار محاسبه درصد",
		"محاسبه درصد تست",
		"درصد تست یارا"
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