import { mosahehStateType } from '@/app/lib/definitions';
import { CheckIcon, XMarkIcon } from '@heroicons/react/20/solid';

function OutputHeadingSpan({ text, children }:{text:string | number, children?:React.ReactNode}) {
    return (<span className={'relative mx-3 text-3xl sm:mx-4 text-emerald-800 inline-block'}>{children}{text}</span>);
}

export default function OutputHeading({ counter }:{counter:mosahehStateType['counter']}) {
	return (<div
                className={' w-fit text-2xl mx-auto md:text-3xl gap-5 flex flex-wrap border-t-2 border-emerald-200 bg-linear-to-b from-emerald-100 to-30% to-transparent'}>
		<OutputHeadingSpan text={counter[0]}><CheckIcon className="mb-2 inline-block size-[36px] text-emerald-600"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[1]}><XMarkIcon className="mb-2 inline-block size-[36px] text-red-600"/></OutputHeadingSpan>
        <OutputHeadingSpan text={counter[2]}>نزده </OutputHeadingSpan>
        <OutputHeadingSpan text={counter[0] + counter[1] + counter[2]}>کل </OutputHeadingSpan>
        <OutputHeadingSpan text={(Math.round(((counter[0] - (counter[1]) / 3) / (counter[0] + counter[1] + counter[2])) * 10000) / 100 || 0) + '%'}></OutputHeadingSpan>
	</div>);
}
