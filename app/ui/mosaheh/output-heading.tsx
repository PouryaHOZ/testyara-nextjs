import { mosahehStateType } from "@/app/lib/definitions";
import { CheckIcon, XMarkIcon } from "@heroicons/react/20/solid";

function OutputHeadingSpan({text, children}:{text:string | number, children?:React.ReactNode}){
    return (<span className={"relative text-base sm:text-lg md:text-xl text-gray-700 font-bold flex items-center whitespace-nowrap py-1 "}>{children}{text}</span>);
}

export default function OutputHeading({counter}:{counter:mosahehStateType['counter']}){
	return (<div
                className="rounded-2xl mx-auto px-3 sm:px-4 gap-x-3 gap-y-2 flex flex-wrap py-4 border-2 bg-white shadow-lg justify-around w-full text-gray-800">
		<OutputHeadingSpan text={counter[0]}><CheckIcon className="inline-block size-5 text-emerald-600 ml-1"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[1]}><XMarkIcon className="inline-block size-5 text-red-600 ml-1"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[2]} text-balance>نزده </OutputHeadingSpan>
        <OutputHeadingSpan text={counter[0]+counter[1]+counter[2]} text-balance>کل </OutputHeadingSpan>
        <OutputHeadingSpan text={(Math.round(((counter[0]-(counter[1])/3)/(counter[0]+counter[1]+counter[2]))*10000)/100 || 0)+'%'}></OutputHeadingSpan>
	</div>);
}