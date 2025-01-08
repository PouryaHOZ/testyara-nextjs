import Image from 'next/image'
import BannerBoxes from '@/app/ui/banner-boxes'
import ExamPoster from '@/public/img/exam-poster.jpg'
import velocityTimeIcon from '@/public/icons/velocity-time.svg'
import analyticsClipboardIcon from '@/public/icons/analytics-clipboard.svg'
import medalWinnerIcon from '@/public/icons/medal-winner.svg'
import pencilRulerIcon from '@/public/icons/pencil-ruler.svg'
import efficiencyIcon from '@/public/icons/efficiency.svg'
import examIcon from '@/public/icons/exam.svg'
import graduationStudentIcon from '@/public/icons/graduation-student.svg'
import graphClipboardIcon from '@/public/icons/graph-clipboard.svg'
import magnifyingGlassAnalytics from '@/public/icons/magnifying-glass-analytics.svg'
import achivementSuccessIcon from '@/public/icons/achievement-success.svg'
import { FadeIn, ZoomIn } from './ui/scroll-effector'
import womanWithHandOnChinIcon from '@/public/icons/woman-with-hand-on-chin.svg'
import diamondIcon from '@/public/icons/diamond.svg'
import comfortableIcon from '@/public/icons/comfortable.svg'
import clockTwoIcon from '@/public/icons/clock2.svg'
export default function Home(){
	return(<>
		<div className="w-full h-[30rem] text-5xl overflow-clip">
			<Image alt="" src={ExamPoster} className="h-full relative" style={{objectFit: "cover"}}/>
			<p className="text-center right-1/2 translate-x-1/2 sm:translate-x-0 sm:right-32 md:right-64 top-72 w-80 mx-auto absolute rounded-2xl backdrop-blur-sm shadow-2xl">تست یارا<span className="text-2xl block text-gray-700">قوی و آماده برای هر آزمون</span></p>
		</div>
		<div className="bg-slate-100 px-5 md:px-0 text-slate-700 pb-24 text-center font-bold flex flex-col gap-32 md:gap-20 pt-10 text-xl lg:text-2xl">
			<h1 className="flex gap-2 text-emerald-700 text-3xl lg:text-5xl flex-col-reverse items-center justify-center"><Image src={medalWinnerIcon} className="size-24" alt=''/><span>تست یارا، دستیار <span className="font-khodkar text-5xl lg:text-8xl text-emerald-600">هوشمند</span> شما در مسیر موفقیت!</span></h1>
			<div className="flex md:flex-row md:gap-0 gap-20 flex-col justify-evenly">
			<FadeIn><h2 className="flex flex-col gap-2 items-center text-nowrap justify-center"><Image src={analyticsClipboardIcon} className="lg:size-48 size-36" alt=''/><span className="flex flex-wrap justify-center items-end gap-2">از تصحیح <span className="font-khodkar lg:text-5xl text-4xl text-indigo-500">سریع</span> تا تخمین <span className="font-khodkar lg:text-5xl text-4xl text-emerald-500">دقیق</span> رتبه و تراز</span></h2></FadeIn>
			<FadeIn><h2 className="flex flex-col gap-2 items-center text-nowrap justify-center"><Image src={velocityTimeIcon} className="lg:size-48 size-36" alt=''/><span>وقت <span className="lg:text-5xl text-4xl text-emerald-500 font-khodkar">کمتر</span> - نتیجه <span className="lg:text-5xl text-4xl font-khodkar text-indigo-500">بهتر</span></span></h2></FadeIn></div>
		</div>
		<ZoomIn><div className="bg-indigo-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-indigo-500  text-5xl md:text-7xl">مصحح</h1></FadeIn>
			<div className='flex flex-col gap-16 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-1"><Image src={pencilRulerIcon} alt="" className="size-16"/><span>وقتت با ارزشه. برای <span className="font-bzibar text-5xl text-orange-500">یادگیریه</span> نه تصحیح!</span></h2></FadeIn>
				<FadeIn><video loop src={"/videos/mosaheh-clip.mp4"} autoPlay muted className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center"><Image src={efficiencyIcon} alt="" className="size-32"/><span>در <span className="font-bzibar text-5xl text-emerald-500">کمترین</span> زمان، تست ها رو <span className="font-khodkar text-5xl text-rose-500 ml-8">دقیق و بی نقص</span> تصحیح کن!</span></h2></FadeIn>
			</div>
		</div></ZoomIn>
		<ZoomIn><div className="bg-orange-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-orange-500  text-5xl md:text-7xl">شبیه‌ساز جلسه</h1></FadeIn>
			<div className='flex flex-col gap-16 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-3"><Image src={examIcon} alt="" className="size-16"/><span>آزمون فردا رو <span className="font-bzibar text-5xl text-orange-500">امروز</span> تجربه کن!</span></h2></FadeIn>
				<FadeIn><video loop src={"/videos/session-simulator-clip.mp4"} autoPlay muted className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center"><Image src={graduationStudentIcon} alt="" className="size-32"/><span>با <span className="font-morvarid font-normal text-4xl text-emerald-500">کمترین</span> استرس،<span className="font-khodkar text-5xl mx-2 text-yellow-500">بالاترین</span> درصد ممکن رو بگیر!</span></h2></FadeIn>
			</div>
		</div></ZoomIn>
		<ZoomIn><div className="bg-emerald-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-emerald-500 text-5xl md:text-7xl">تخمین تراز و رتبه</h1></FadeIn>
			<div className='flex flex-col gap-5 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-3 items-center"><Image src={graphClipboardIcon} alt="" className="size-16"/><span>رتبه و ترازت رو <span className="font-bzibar text-5xl text-indigo-500">دقیق‌تر</span> از همیشه تخمین بزن، <span className="font-bzibar text-5xl text-rose-500">مطمئن‌تر</span> از همیشه برنامه‌ریزی کن!</span><Image src={magnifyingGlassAnalytics} alt="" className="size-16"/></h2></FadeIn>
				<FadeIn><video loop src={"/videos/takhmin-clip.mp4"} autoPlay muted className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center"><Image src={achivementSuccessIcon} alt="" className="size-32"/><span>با تست یارا، همیشه <span className="font-morvarid font-normal text-rose-500 border-b-2 border-rose-500 border-dashed text-4xl">یک قدم جلوتر</span> باش!</span></h2></FadeIn>
			</div>
		</div></ZoomIn>
		<ZoomIn>
		<div className="bg-sky-100 px-5 md:px-0 text-slate-700 pb-24 text-center font-bold flex flex-col gap-48 md:gap-20 pt-10 text-xl lg:text-2xl">
			<FadeIn><h1 className="flex gap-16 text-emerald-700 text-4xl lg:text-7xl flex-col-reverse items-center justify-center"><Image src={womanWithHandOnChinIcon} className="size-48" alt=''/><span>حالا، چرا تست یارا؟</span></h1></FadeIn>
			<FadeIn><div className="flex md:flex-row md:gap-0 gap-48 flex-col justify-evenly">
			<h2 className="flex flex-1 flex-col gap-10 items-center justify-center"><Image src={diamondIcon} className="lg:size-48 size-36" alt=''/><span className="text-black text-4xl">ابزارهایی نایاب</span><span>مصحح، شبیه‌ساز جلسه، تخمین تراز – همه اینها ابزارهایی هستند که تنها در تست یارا پیدا می‌شوند!</span></h2>
			<h2 className="flex flex-1 flex-col gap-2 items-center justify-center"><Image src={comfortableIcon} className="lg:size-48 size-36" alt=''/><span className="text-black text-4xl">استفاده راحت</span><span>ابزارها رو طوری طراحی کردیم که به راحتی برای شما قابل استفاده باشند. فقط با چند کلیک، به ابزار مورد نیاز دسترسی پیدا می‌کنید!</span></h2></div></FadeIn>
			<div className="flex md:flex-row md:gap-0 gap-48 flex-col justify-evenly">
			<FadeIn><h2 className="flex flex-col gap-2 items-center justify-center"><Image src={clockTwoIcon} className="lg:size-48 size-36" alt=''/><span className="text-black text-4xl">صرفه جویی در زمان</span><span>تست زنی رو راحت کردیم! شما رو درس و تست تمرکز کنید، برای جزئیات به ما اعتماد کنید!</span></h2></FadeIn></div>
		</div>
		</ZoomIn>
		<div className="h-min-96 shadow-[0_-40px_30px_30px_hsla(0,100%,100%,1)] mx-auto bg-[linear-gradient(to_right,rgb(209,250,229)_1px,transparent_1px),linear-gradient(to_bottom,rgb(209,250,229)_1px,transparent_1px)] bg-[size:32px_32px] pb-16 pt-5">
			<p className="text-xl text-center md:text-right md:mr-10 before:size-8 before:ml-2 before:top-1 before:relative before:inline-block before:bg-contain mb-2"><Image alt="" className="inline-block ml-2" src="/img/favicon-org.png"height="40" width="40"/>تست یارا با ابزارهای ویژه</p>
			<div className="flex flex-wrap justify-center"><BannerBoxes/></div>
		</div>
	</>)
}