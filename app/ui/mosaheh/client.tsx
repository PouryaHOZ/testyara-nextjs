'use client'
import InputBox from "@/app/ui/mosaheh/input-box";
import clsx from "clsx";
import { useCallback, useEffect, useState } from "react";
import { mosahehStateType } from "@/app/lib/definitions";
import DetailsBox from "@/app/ui/mosaheh/details-box";
import OutputHeading from "@/app/ui/mosaheh/output-heading";
import QuestionNumberShowcase from "@/app/ui/mosaheh/question-number-showcase";
import { Tutorial } from "@/app/ui/components/tutorial"; // Import the new Tutorial component

const mosahehTutorialSteps = [
  {
    text: "سلام به کنکوری‌های خفن! من پویا هستم، اومدم تا با مصحح تست یارا کارنامه‌هاتون رو سریع و دقیق تحلیل کنیم! آماده‌اید؟ بزن بریم!",
    characterPose: 'happy' as const,
  },
  {
    text: "اولین قدم: شماره شروع سوالات رو اینجا وارد کنید. مثلاً اگه از سوال ۱ شروع میشه، بنویسید ۱! من وارد می‌کنم!",
    highlightSelector: "input[placeholder='شماره اولین سوال']",
    characterPose: 'pointing-left' as const,
    action: { type: 'input' as const, selector: "input[placeholder='شماره اولین سوال']", value: '1' },
  },
  {
    text: "حالا کلید سوالات رو اینجا وارد کنید (مثلاً: ۱۲۳۴۰۱۲۳). من پرش می‌کنم، فقط نگاه کنید!",
    highlightSelector: "input[placeholder='کلید']",
    characterPose: 'pointing-left' as const,
    action: { type: 'input' as const, selector: "input[placeholder='کلید']", value: '12340123' },
  },
  {
    text: "عالیه! حالا روی این دکمه بزنید تا بریم سراغ وارد کردن پاسخ‌ها! هیجان‌انگیزه!",
    highlightSelector: "button.mx-auto.block.green-button.text-xl",
    characterPose: 'pointing-left' as const,
    action: { type: 'callFunction' as const, _name: 'beforeAnswer', _value: false }, // Use callFunction to directly change state
  },
  {
    text: "رسیدیم به وارد کردن پاسخ‌ها! گزینه درست رو انتخاب کنید یا بزنید 'نزده'. من برای سوال اول، گزینه '1' رو می‌زنم!",
    highlightSelector: "div.flex.gap-2.mx-auto > button:nth-child(1)", // Highlight answer button 1
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: "div.flex.gap-2.mx-auto > button:nth-child(1)" }, // Click answer button 1
  },
  {
    text: "سوال دوم، گزینه '2'. دیدید؟ خودش میره سوال بعدی!",
    highlightSelector: "div.flex.gap-2.mx-auto > button:nth-child(2)", // Highlight answer button 2
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: "div.flex.gap-2.mx-auto > button:nth-child(2)" }, // Click answer button 2
  },
  {
    text: "سوال سوم هم 'نزده'! اینجوری همه‌جور حالت رو یاد گرفتید!",
    highlightSelector: "div.flex.gap-2.mx-auto > button:nth-child(5)", // Highlight answer button 'نزده'
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: "div.flex.gap-2.mx-auto > button:nth-child(5)" }, // Click answer button 'نزده'
  },
  {
    text: "خب، چند تا سوال رو حل کردیم! اینم 'خلاصه تحلیل' آزمونتون: چند تا درست، غلط و نزده! چقدر کاربردی!",
    highlightSelector: ".w-fit.text-2xl.mx-auto.md\\:text-3xl.gap-5.flex.flex-wrap.border-t-2.border-emerald-200", // OutputHeading's parent div
    characterPose: 'default' as const,
  },
  {
    text: "می‌خواید جزئیات بیشتر؟ روی 'دیدن جزئیات' بزنید! اینجا همه سوالات رو با پاسخ کامل می‌تونید ببینید!",
    highlightSelector: "details.font-bold.duration-300", // DetailsBox's details tag
    characterPose: 'happy' as const,
    action: { type: 'click' as const, selector: "details.font-bold.duration-300 > summary" }, // Click on summary to open details
  },
  {
    text: "اینجا دکمه‌های ناوبریه! می‌تونید بین سوالات جابجا بشید. مثلاً روی '1' کلیک می‌کنم تا پاسخ رو ویرایش کنیم.",
    highlightSelector: "div.relative.duration-500.w-fit.flex.gap-2.items-baseline > span:nth-child(1)", // Highlight question 1 button
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: "div.relative.duration-500.w-fit.flex.gap-2.items-baseline > span:nth-child(1)" }, // Click on question 1
  },
  {
    text: "برگشتیم سوال 1! حالا پاسخ رو تغییر میدم: از '1' به '3'. به همین راحتی میشه ویرایش کرد!",
    highlightSelector: "div.flex.gap-2.mx-auto > button:nth-child(3)", // Highlight answer button '3'
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: "div.flex.gap-2.mx-auto > button:nth-child(3)" }, // Change answer to '3'
  },
  {
    text: "کارمون اینجا تموم شد! اگه خواستید اطلاعات اولیه رو تغییر بدید، روی 'اصلاح' کلیک کنید. من همیشه آماده‌ام!",
    characterPose: 'pointing-left' as const,
    highlightSelector: ".flex.flex-col-reverse.lg\\:flex-row.gap-10.h-fit > button.green-button.text-base",
  },
  {
    text: "تبریک! شما یک نابغه‌اید! حالا با خیال راحت از مصحح استفاده کنید و آزمون‌هاتون رو تحلیل کنید. تست یارا همیشه کنار شماست!",
    characterPose: 'happy' as const,
  },
];

export default function MosahehClient(){
    const [state, changeState]=useState<mosahehStateType>({beforeAnswer:true,answerString:'',keys:'',firstQ:1,counter:[0,0,0,'','',''], QNow:1,});
    const [showTutorial, setShowTutorial] = useState(false); // Default to false, will be set by useEffect
    
    useEffect(() => {
      if (typeof window !== 'undefined') {
        const tutorialSeen = localStorage.getItem('mosahehTutorialSeen');
        if (!tutorialSeen) {
          setShowTutorial(true);
        }
      }
    }, []);

    const handleTutorialComplete = useCallback(() => {
        setShowTutorial(false);
        if (typeof window !== 'undefined') {
            localStorage.setItem('mosahehTutorialSeen', 'true');
        }
        resetMosaheh();
    }, []);

    const handleTutorialSkip = useCallback(() => {
        setShowTutorial(false);
        if (typeof window !== 'undefined') {
            localStorage.setItem('mosahehTutorialSeen', 'true');
        }
        resetMosaheh();
    }, []);

    const calc = useCallback(():mosahehStateType['counter']=>{
		if (state.answerString==undefined || state.keys==undefined) return state.counter;
		const length = Math.min(state.answerString.length,state.keys.length);
		const   a = state.answerString,
                k = state.keys;
        const calc:mosahehStateType['counter']= [0,0,0,'','',''];
		const wrong = (i: string | number,a: string)=>{calc[1]++; calc[4]+=i+':'+a+';'};
		const correct = (i: string | number,a: string)=>{calc[0]++; calc[3]+=i+':'+a+';'};
		const unset = (i: string | number,a: string)=>{calc[2]++; calc[5]+=i+':'+a+';'};
		try {
			for(let i=0;i<length;i++) {
				if(a[i]==='0') unset(i,k[i]);
				else if(a[i]===k[i]) correct(i,a[i]);
				else wrong(i,a[i]+':'+k[i]);
			}
		} catch (error) {
			console.error('calc function error', error);
		}
		return calc;
	},[state.answerString, state.keys, state.counter])

    const stateChanger = useCallback((name: string,value: string|boolean|number|(string|number)[] | { index: number; time: number })=> changeState(values =>{ return {...values, [name]:value}}),[]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const head = document.querySelector('head');
            if (head) {
                let script = document.querySelector('script[type="application/ld+json"][data-tool="mosaheh"]');
                if (!script) {
                    script = document.createElement('script');
                    script.setAttribute('type', 'application/ld+json');
                    script.setAttribute('data-tool', 'mosaheh');
                    head.appendChild(script);
                }

                const schema = {
                    "@context": "https://schema.org",
                    "@type": "SoftwareApplication",
                    "name": "مصحح کنکور",
                    "operatingSystem": "Any",
                    "applicationCategory": "EducationalApplication",
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "4.7",
                        "reviewCount": "200"
                    },
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "IRR"
                    },
                    "description": "ابزاری دقیق برای محاسبه درصد و تراز آزمون‌های تستی، با قابلیت نمایش جزئیات و تحلیل عملکرد.",
                    "featureList": [
                        "محاسبه دقیق درصد و تراز",
                        "نمایش تعداد سوالات صحیح، غلط و بدون پاسخ",
                        "تحلیل آماری عملکرد"
                    ]
                };
                script.textContent = JSON.stringify(schema);
            }
        }
    }, []);

    useEffect(() => {
        const result = calc()
        stateChanger('counter', result);
    },[state.answerString, state.keys, calc, stateChanger]);
	
    const resetMosaheh = () => {
      changeState({beforeAnswer:true,answerString:'',keys:'',firstQ:1,counter:[0,0,0,'','',''], QNow:1,});
      // Do not reset showTutorial here, as it's now managed by localStorage
    };

    return(<>
    {showTutorial && (
        <Tutorial
          steps={mosahehTutorialSteps}
          onComplete={handleTutorialComplete} // Use the new handler
          onSkip={handleTutorialSkip} // Use the new handler
          onAction={stateChanger} // Pass stateChanger to Tutorial for actions
        />
      )}
    <div className="app-top"/>
    <div className='py-12 flex bg-slate-50 flex-col items-center gap-5 min-h-screen'>
        <h1 className="border-b-4 font-extrabold text-4xl text-center border-emerald-500 w-full px-4 mx-auto pb-4 mb-10 shadow-sm text-gray-900 text-balance">مصحح هوشمند تست یارا</h1>
		<p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mt-4 leading-relaxed px-4 text-balance">
			با مصحح هوشمند تست یارا، کارنامه‌های خود را سریع و دقیق تحلیل کنید. با وارد کردن کلید سوالات و پاسخ‌های خود،
			نتایج جامع شامل تعداد سوالات درست، غلط و نزده را مشاهده کرده و عملکرد خود را بهبود بخشید.
			این ابزار به شما کمک می‌کند تا نقاط قوت و ضعف خود را شناسایی کرده و با برنامه‌ریزی بهتر، برای آزمون‌های بعدی آماده شوید.
		</p>
		{state.beforeAnswer && (
			<div className="rounded-2xl px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg mt-8 w-full max-w-2xl">
            <InputBox
                oc={(e) => {stateChanger('firstQ',Number(e.target.value||1)); stateChanger('QNow',Number(e.target.value||1)); console.log(Number(e.target.value || 1))}}
                cn='mx-auto'
                ph='شماره اولین سوال'/>
            <InputBox
                oc={(e) => stateChanger('keys',e.target.value)}
                cn='mx-auto'
                ph='کلید'/>
		    <button
                onClick={()=>stateChanger('beforeAnswer',false)}
					className={'mx-auto block green-button text-xl px-6 py-3 border border-transparent font-medium rounded-lg shadow-md bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200 w-full max-w-xs'}>تایید</button>
        </div>
		)}
		{!state.beforeAnswer && (
			<div className="flex flex-col gap-5 w-full max-w-2xl mt-8">
				<OutputHeading counter={state.counter}/>
				<div className="w-full duration-300 flex flex-col gap-5 lg:flex-row justify-between">
					<div className='flex flex-wrap gap-5 h-fit justify-center'>
		            <button
                       onClick={()=>stateChanger('beforeAnswer',true)}
							className={'green-button text-base px-6 py-3 border border-transparent font-medium rounded-lg shadow-sm bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200 w-full max-w-xs'}>اصلاح</button>
		            <div className="flex flex-wrap gap-2 mx-auto justify-center">
                        {[{title:'1',value:'1'},
                            {title:'2',value:'2'},
                            {title:'3',value:'3'},
                            {title:'4',value:'4'},
                            {title:'نزدن',value:'0'}].map((e,i)=>{
                                return (<button 
                                            key={'button-'+i}
												className={clsx("text-xl md:text-2xl text-gray-700 border-4 duration-200 border-slate-300 hover:bg-slate-100 focus:ring-slate-200 focus:ring-3  rounded-xl hover:cursor-pointer px-4 py-2 shadow-sm",
                                                {
														" bg-emerald-50 ring-3 ring-emerald-300 text-emerald-800 ":state.answerString[state.QNow-1]===e.value
                                                }
                                            )}
                                            onClick={()=>{const a = state.answerString.split('');
                                            a[state.QNow-1]=e.value;
                                            console.log(a,state.QNow,a[state.QNow-1],state.answerString)
                                            stateChanger('answerString',a.join(''))
                                            if(state.QNow != state.firstQ+state.keys.length-1) stateChanger('QNow',state.QNow*1+1)
                                                else stateChanger('QNow',state.QNow)
                                            }}>{e.title}</button>)
                            })}
                    </div>
		        </div>
                <QuestionNumberShowcase stateChanger={stateChanger} firstQ={state.firstQ} keys={state.keys} QNow={state.QNow}/>
            </div>
		    <DetailsBox counter={state.counter} firstQ={state.firstQ}/>
        </div>
		)}
    </div>
    </>)
}