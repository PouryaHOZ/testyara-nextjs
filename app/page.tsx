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
import Link from 'next/link'

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "تست یارا",
  "url": "https://testyara.ir",
  "logo": "https://testyara.ir/img/logo-org.png",
  "sameAs": [
    "https://www.instagram.com/testyara.ir",
    "https://t.me/testyar-ir"
  ]
};

export default function Home(){
	return(<>
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
		/>
		<div className="w-full h-120 text-3xl overflow-clip relative">
			<Image alt="عکس پر کردن تست های کنکور، نمایانگر پیشرفت در کنکور" fetchPriority='high' fill src={ExamPoster} loading='eager' sizes="(max-width:720px) 720px, 100vw" className="h-full relative object-cover object-center"/>
			<p className="text-center right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 w-[90%] max-w-sm mx-auto absolute rounded-2xl backdrop-blur-xs shadow-2xl text-gray-800 md:translate-x-0 md:right-64 md:top-72">تست یارا<span className="text-2xl block text-emerald-800">قوی و آماده برای هر آزمون</span></p>
		</div>
		{/*First intro*/}
		<div className="bg-slate-100 px-5 md:px-0 text-slate-700 pb-24 text-center font-bold flex flex-col gap-16 md:gap-20 pt-10 text-xl lg:text-2xl">
			<h1 className="flex gap-2 text-emerald-700 text-3xl lg:text-4xl flex-col-reverse items-center justify-center text-balance"><Image src={medalWinnerIcon} className="size-24" alt='مدال، نشان موفقیت در کنکور تست یارا'/><span>تست یارا، دستیار <span className="text-5xl lg:text-6xl text-emerald-600">هوشمند</span> شما در مسیر موفقیت!</span></h1>
			<div className="flex md:flex-row md:gap-0 gap-10 flex-col justify-evenly">
			<FadeIn><h2 className="flex flex-col gap-2 items-center text-nowrap justify-center"><Image src={analyticsClipboardIcon} className="lg:size-48 size-36" alt='نمودار، نشان پیشرفت'/><span className="flex flex-wrap justify-center items-end gap-2">از تصحیح <span className=" lg:text-4xl text-3xl text-indigo-500">سریع</span> تا تخمین <span className=" lg:text-4xl text-3xl text-emerald-500">دقیق</span> رتبه و تراز</span></h2></FadeIn>
			<FadeIn><h2 className="flex flex-col gap-2 items-center text-nowrap justify-center"><Image src={velocityTimeIcon} className="lg:size-48 size-36" alt='ساعت، نشان صرفه جویی در وقت تست زنی'/><span>وقت <span className="lg:text-4xl text-3xl text-emerald-500 ">کمتر</span> - نتیجه <span className="lg:text-4xl text-3xl  text-indigo-500">بهتر</span></span></h2></FadeIn></div>
		</div>
		{/* New section for prominent tool promotion */}
		<div className="bg-linear-to-r from-emerald-50 to-indigo-50 px-5 md:px-0 py-16 text-slate-700 text-center flex flex-col items-center gap-10">
			<h2 className="text-3xl lg:text-5xl font-extrabold text-gray-800 text-balance">ابزارهای هوشمند تست یارا</h2>
			<p className="text-xl lg:text-2xl text-gray-600 max-w-2xl text-balance">با ابزارهای قدرتمند ما، تجربه کنکورت رو متحول کن!</p>
			<div className="flex flex-col sm:flex-row gap-8 justify-center w-full max-w-4xl">
				<Link href="/mosaheh" className="flex-1 flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
					<Image src={pencilRulerIcon} alt="مصحح کنکور تست یارا" className="size-24 mb-4" />
					<span className="text-2xl font-bold text-indigo-600 mb-2">مصحح</span>
					<p className="text-gray-700 text-center">تصحیح سریع و دقیق تست‌ها و محاسبه درصد و تراز</p>
				</Link>
				<Link href="/shabih-saz-jalaseh" className="flex-1 flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
					<Image src={examIcon} alt="شبیه‌ساز جلسه کنکور تست یارا" className="size-24 mb-4" />
					<span className="text-2xl font-bold text-orange-600 mb-2">شبیه‌ساز جلسه</span>
					<p className="text-gray-700 text-center">شبیه‌سازی کامل شرایط آزمون کنکور</p>
				</Link>
				<Link href="/takhmin" className="flex-1 flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
					<Image src={graphClipboardIcon} alt="تخمین رتبه و تراز تست یارا" className="size-24 mb-4" />
					<span className="text-2xl font-bold text-emerald-600 mb-2">تخمین رتبه و تراز</span>
					<p className="text-gray-700 text-center">دقیق‌ترین تخمین رتبه کنکور و محاسبه تراز نهایی</p>
				</Link>
			</div>
		</div>
		{/*Takhmin*/}
		<ZoomIn><div className="bg-emerald-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-emerald-500 text-3xl md:text-7xl text-balance">تخمین تراز و رتبه</h1></FadeIn>
			<div className='flex flex-col gap-16 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-3 items-center text-balance"><Image src={graphClipboardIcon} alt="نمودار، نماد تحلیل رتبه و تراز و نمرات" className="size-16"/><span>رتبه و ترازت رو <span className="lg:text-4xl  text-3xl text-indigo-500">دقیق‌تر</span> از همیشه تخمین بزن، <span className="lg:text-4xl  text-3xl text-rose-500">مطمئن‌تر</span> از همیشه برنامه‌ریزی کن!</span><Image src={magnifyingGlassAnalytics} alt="" className="size-16"/></h2></FadeIn>
				<FadeIn><video loop src={"/videos/takhmin-clip.mp4"} autoPlay muted playsInline poster="/img/takhmin-poster.jpg" className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center text-balance"><Image src={achivementSuccessIcon} alt="قله کوه، نماد موفقیت با تخمین رتبه و تراز" className="size-32"/><span>با تست یارا، همیشه <span className="text-rose-500 border-b-2 border-rose-500 border-dashed lg:text-4xl text-3xl">یک قدم جلوتر</span> باش!</span></h2></FadeIn>
				<FadeIn><Link className="rounded-xl border-2 px-10 py-4 border-emerald-300 mt-2 text-balance" href="/takhmin">همین الان امتحان کن!</Link></FadeIn>
			</div>
		</div></ZoomIn>
		{/*Solver*/}
		<ZoomIn><div className="bg-indigo-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-indigo-500  text-3xl md:text-7xl text-balance">مصحح</h1></FadeIn>
			<div className='flex flex-col gap-16 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-1 text-balance"><Image src={pencilRulerIcon} alt="مداد خط کش، برای یادگیری دروس کنکور" className="size-16"/><span>وقتت با ارزشه. برای <span className="lg:text-4xl text-3xl text-orange-500">یادگیریه</span> نه تصحیح!</span></h2></FadeIn>
				<FadeIn><video loop src={"/videos/takhmin-clip.mp4"} autoPlay muted playsInline poster="/img/mosaheh-poster.png" className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center text-balance"><Image src={efficiencyIcon} alt="بهینه سازی، نماد افزایش سرعت تست زنی" className="size-32"/><span>در <span className="lg:text-4xl  text-3xl text-emerald-500">کمترین</span> زمان، تست ها رو <span className="lg:text-4xl  text-3xl text-rose-500">دقیق و بی نقص</span> تصحیح کن!</span></h2></FadeIn>
				<FadeIn><Link className="rounded-xl border-2 px-10 py-4 border-indigo-300 text-balance" href="/mosaheh">همین الان امتحان کن!</Link></FadeIn>
			</div>
		</div></ZoomIn>
		{/*Session Simulator*/}
		<ZoomIn><div className="bg-orange-100 px-5 md:px-0 pb-24 text-slate-700 text-center items-center font-bold flex flex-col gap-20 pt-10 md:text-2xl text-xl">
			<FadeIn><h1 className="text-center flex gap-2 text-orange-500  text-3xl md:text-7xl text-balance">شبیه‌ساز جلسه</h1></FadeIn>
			<div className='flex flex-col gap-16 items-center justify-evenly'>
				<FadeIn><h2 className="flex-1 flex gap-3 text-balance"><Image src={examIcon} alt="برگه امتحان، نماد آزمون" className="size-16"/><span>آزمون فردا رو <span className="lg:text-4xl text-3xl text-orange-500">امروز</span> تجربه کن!</span></h2></FadeIn>
				<FadeIn><video loop src={"/videos/session-simulator-clip.mp4"} autoPlay muted playsInline poster="/img/session-simulator-poster.png" className="h-fit lg:h-96 flex-2 mx-auto object-contain rounded-2xl shadow-lg w-[90%] lg:w-fit"/></FadeIn>
				<FadeIn><h2 className="flex-1 flex-col-reverse flex gap-10 items-center text-balance"><Image src={graduationStudentIcon} alt="فارغ التحصیل، نماد قبولی با تست یارا" className="size-32"/><span>با <span className="lg:text-4xl text-3xl text-emerald-500">کمترین</span> استرس،<span className="lg:text-4xl text-3xl mx-2 text-yellow-500">بالاترین</span> درصد ممکن رو بگیر!</span></h2></FadeIn>
				<FadeIn><Link className="rounded-xl border-2 px-10 py-4 border-orange-300 text-balance" href="/shabih-saz-jalaseh">همین الان امتحان کن!</Link></FadeIn>
			</div>
		</div></ZoomIn>
		
		<ZoomIn>
		{/*Why Us*/}
		<div className="bg-sky-100 px-5 md:px-0 text-slate-700 pb-24 text-center font-bold flex flex-col gap-20 md:gap-20 pt-10 text-xl lg:text-2xl">
			<FadeIn><h1 className="flex gap-16 text-emerald-700 text-3xl lg:text-7xl flex-col-reverse items-center justify-center text-balance"><Image src={womanWithHandOnChinIcon} className="size-48" alt='تفکر، برای انتخاب تست یارا'/><span>حالا، چرا تست یارا؟</span></h1></FadeIn>
			<FadeIn><div className="flex md:flex-row md:gap-0 gap-10 flex-col justify-evenly">
			<h2 className="flex flex-1 flex-col gap-10 items-center justify-center"><Image src={diamondIcon} className="lg:size-48 size-36" alt='الماس، نماد ابزارهایی نادر و کم یاب تست یارا'/><span className="text-black text-3xl text-balance">ابزارهایی نایاب</span><span>مصحح، شبیه‌ساز جلسه، تخمین تراز – همه اینها ابزارهایی هستند که تنها در تست یارا پیدا می‌شوند!</span></h2>
			<h2 className="flex flex-1 flex-col gap-2 items-center justify-center"><Image src={comfortableIcon} className="lg:size-48 size-36" alt='مبل، نمار راحتی استفاده تست یارا'/><span className="text-black text-3xl text-balance">استفاده راحت</span><span>ابزارها رو طوری طراحی کردیم که به راحتی برای شما قابل استفاده باشند. فقط با چند کلیک، به ابزار مورد نیاز دسترسی پیدا می‌کنید!</span></h2></div></FadeIn>
			<div className="flex md:flex-row md:gap-0 gap-10 flex-col justify-evenly">
			<FadeIn><h2 className="flex flex-col gap-2 items-center justify-center"><Image src={clockTwoIcon} className="lg:size-48 size-36" alt='ساعت، نماد صرفه جویی و سرعت تست یارا'/><span className="text-black text-3xl text-balance">صرفه جویی در زمان</span><span>تست زنی رو راحت کردیم! شما رو درس و تست تمرکز کنید، برای جزئیات به ما اعتماد کنید!</span></h2></FadeIn></div>
		</div>
		</ZoomIn>
		<div className="h-min-96 shadow-[0_-40px_30px_30px_hsla(0,100%,100%,1)] mx-auto bg-[linear-gradient(to_right,rgb(209,250,229)_1px,transparent_1px),linear-gradient(to_bottom,rgb(209,250,229)_1px,transparent_1px)] bg-size-[32px_32px] pb-16 pt-5">
			<p className="text-xl text-center md:text-right md:mr-10 before:size-8 before:ml-2 before:top-1 before:relative before:inline-block before:bg-contain mb-2"><Image alt="نماد تست یارا" className="inline-block ml-2" src="/img/favicon-org.png"height="40" width="40"/>تست یارا با ابزارهای ویژه</p>
			<div className="flex flex-wrap justify-center"><BannerBoxes/></div>
		</div>
	</>)
}