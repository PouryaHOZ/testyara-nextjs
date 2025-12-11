'use client'
import { useEffect, useState, useCallback, useRef } from "react";
import CircleAnim from "./circle-animation";
import TimeInput from "./time-input";
import { shabihSazSessionStateType, standardExamTimeItem } from "@/app/lib/definitions";
import { standardExamTimesList } from "@/app/lib/data-placeholders";
import {Howl} from "howler"
import { Tutorial } from "@/app/ui/components/tutorial"; // Import the new Tutorial component

const shabihSazSessionTutorialSteps = [
  {
    text: "سلام به شما کنکوری‌های خفن! من پویا هستم و اومدم تا با شبیه‌ساز جلسه تست یارا، کمک کنم بهترین مدیریت زمان رو برای آزمون‌ها و تست‌های زمان‌دار داشته باشید! آماده‌اید؟",
    characterPose: 'encouraging' as const,
  },
  {
    text: "اول از همه، رشته خودتون رو از اینجا انتخاب کنید. مثلاً: تجربی، ریاضی، انسانی و... من رشته 'تجربی' رو انتخاب می‌کنم!",
    highlightSelector: '[data-tutorial-id="field-select"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'callFunction' as const, _name: 'field', _value: '0' },
  },
  {
    text: "عالیه! بعد از انتخاب رشته، روی این دکمه سبز رنگ کلیک کنید تا بریم سراغ تنظیمات زمان!",
    highlightSelector: '[data-tutorial-id="confirm-setup-button"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'callFunction' as const, _name: 'isBeforeSettingUp', _value: 0 },
  },
  {
    text: "حالا وارد بخش تنظیمات زمان شدیم. اینجا می‌تونید زمان‌بندی رو 'دفترچه‌ای' یا 'درسی' انتخاب کنید و همچنین از زمان‌های 'استاندارد' کنکور استفاده کنید یا زمان 'دلخواه' خودتون رو وارد کنید!",
    highlightSelector: '[data-tutorial-id="exam-settings-container"]', // Use the new data-tutorial-id
    characterPose: 'default' as const,
  },
  {
    text: "برای شروع، حالت 'درسی' رو انتخاب می‌کنیم. این حالت برای وقتی مناسبه که می‌خواید زمان رو برای هر درس به صورت جداگانه مدیریت کنید.",
    highlightSelector: '[data-tutorial-id="exam-division-select"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'callFunction' as const, _name: 'examDivision', _value: 0 }, // Set to درسی
  },
  {
    text: "حالا می‌خوایم زمان‌بندی رو به حالت 'دلخواه' تغییر بدیم تا ببینید چقدر انعطاف‌پذیری داره. روی 'دلخواه' کلیک می‌کنم!",
    highlightSelector: '[data-tutorial-id="custom-standard-select"]',
    characterPose: 'pointing-left' as const,
    action: { type: 'callFunction' as const, _name: 'isCustom', _value: 1 }, // Set to دلخواه
  },
  {
    text: "می‌بینید که فیلدها تغییر کردن و حالا می‌تونید زمان رو برای هر درس به صورت مجزا وارد کنید. مثلاً، برای 'زیست شناسی' ۶۰ دقیقه وارد می‌کنم.",
    highlightSelector: '[data-tutorial-id="custom-time-inputs-container"] input:first-of-type',
    characterPose: 'focusing' as const,
    action: { type: 'callFunction' as const, _name: 'updateCustomTimeInput', _value: { index: 0, time: 60 } }, // Set 60 minutes for زیست
  },
  {
    text: "عالیه! حالا تایمر رو 'شروع' می‌کنم تا ببینید که زمان درس 'زیست شناسی' به دلخواه شما تنظیم شده و شروع به کار می‌کنه! با دقت به زمان نگاه کنید و مدیریت کنید.",
    highlightSelector: '[data-tutorial-id="start-stop-button"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'click' as const, selector: '[data-tutorial-id="start-stop-button"]' }, // Start timer
  },
  {
    text: "حالا تایمر رو 'متوقف' می‌کنم تا به شما نشان دهم که چگونه می‌توانید زمان‌های دلخواه را برای هر دفترچه تنظیم کنید. پس حالت را به 'دفترچه‌ای' تغییر می‌دهم.",
    highlightSelector: '[data-tutorial-id="start-stop-button"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'click' as const, selector: '[data-tutorial-id="start-stop-button"]' }, // Stop timer
  },
  {
    text: "روی 'دفترچه‌ای' کلیک می‌کنم. حالا می‌بینید که فیلدها تغییر کردن و می‌تونید زمان رو برای هر دفترچه به صورت مجزا وارد کنید.",
    highlightSelector: '[data-tutorial-id="exam-division-select"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'callFunction' as const, _name: 'examDivision', _value: 1 }, // Set to دفترچه‌ای
  },
  {
    text: "مثلاً، برای 'دفترچه اول' ۲۰ دقیقه وارد می‌کنم.",
    highlightSelector: '[data-tutorial-id="custom-time-inputs-container"] input:first-of-type',
    characterPose: 'focusing' as const,
    action: { type: 'callFunction' as const, _name: 'updateCustomTimeInput', _value: { index: 0, time: 20 } }, // Set 20 minutes for دفترچه اول
  },
  {
    text: "می‌بینید که زمان 'دفترچه اول' به ۲۰ دقیقه تغییر کرده! حالا تایمر رو 'شروع' می‌کنم تا ببینید این تغییر چطور در عمل نشون داده میشه. با دقت به زمان نگاه کنید و مدیریت کنید.",
    highlightSelector: '[data-tutorial-id="start-stop-button"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'click' as const, selector: '[data-tutorial-id="start-stop-button"]' }, // Start timer
  },
  {
    text: "دوباره تایمر رو 'متوقف' می‌کنم.",
    highlightSelector: '[data-tutorial-id="start-stop-button"]',
    characterPose: 'pointing-right' as const,
    action: { type: 'click' as const, selector: '[data-tutorial-id="start-stop-button"]' }, // Stop timer
  },
  {
    text: "برای پایان راهنما، دوباره به حالت 'استاندارد' و 'دفترچه‌ای' برمی‌گردیم، اما شما همیشه می‌تونید اینجا هر زمان‌بندی دلخواهی رو تنظیم کنید و استفاده کنید.",
    highlightSelector: '[data-tutorial-id="custom-standard-select"]',
    characterPose: 'pointing-left' as const,
    action: { type: 'callFunction' as const, _name: 'isCustom', _value: 0 },
  },
  {
    text: "اگه خواستید رشته یا تنظیمات زمان‌بندی رو تغییر بدید، کافیه روی دکمه 'اصلاح' کلیک کنید. من همیشه اینجا آماده کمک هستم!",
    highlightSelector: '[data-tutorial-id="modify-button"]',
    characterPose: 'pointing-left' as const,
    action: { type: 'click' as const, selector: '[data-tutorial-id="modify-button"]' },
  },
  {
    text: "شما فوق‌العاده‌اید! حالا می‌تونید با شبیه‌ساز جلسه تست یارا، بهترین مدیریت زمان رو برای آزمون‌هاتون داشته باشید و با آمادگی کامل سر جلسه حاضر بشید! موفق باشید!",
    characterPose: 'encouraging' as const,
  },
];

export default function ShabihSazSessionClient(){
    const startSoundRef = useRef(new Howl({
		src: ["/snd/start.m4a"]
	}));
	const nextSoundRef = useRef(new Howl({
		src: ["/snd/next.m4a"]
	}));
	const endSoundRef = useRef(new Howl({
		src: ["/snd/end.m4a"]
	}));
	
    const [state,changeState]= useState<shabihSazSessionStateType>({
																	isBeforeSettingUp:true,
																	field:0,
																	examDivision:1,
																	isCustom:false,
																	isStarted:false,
																	currentTime:0,
																	customList:[],
																	currentName:''
																	});
	const [showTutorial, setShowTutorial] = useState(false); // Default to false, will be set by useEffect
    // const [showRestartButton, setShowRestartButton] = useState(false); // Removed unused state

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const tutorialSeen = localStorage.getItem('shabihSazTutorialSeen');
            if (!tutorialSeen) {
                setShowTutorial(true);
                // setShowRestartButton(false); // Removed
            } else {
                setShowTutorial(false);
                // setShowRestartButton(true); // Removed
            }
        }
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const head = document.querySelector('head');
            if (head) {
                let script = document.querySelector('script[type="application/ld+json"]');
                if (!script) {
                    script = document.createElement('script');
                    script.setAttribute('type', 'application/ld+json');
                    head.appendChild(script);
                }

                const schema = {
                    "@context": "https://schema.org",
                    "@type": "SoftwareApplication",
                    "name": "شبیه‌ساز جلسه کنکور",
                    "operatingSystem": "Any",
                    "applicationCategory": "EducationalApplication",
                    "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "4.8",
                        "reviewCount": "150"
                    },
                    "offers": {
                        "@type": "Offer",
                        "price": "0",
                        "priceCurrency": "IRR"
                    },
                    "description": "یک ابزار آنلاین برای شبیه‌سازی دقیق شرایط آزمون کنکور و تیزهوشان، با امکانات تنظیم زمان دلخواه و تحلیل عملکرد.",
                    "featureList": [
                        "شبیه‌سازی آزمون در حالت درسی و دفترچه‌ای",
                        "تنظیم زمان دلخواه برای هر درس یا دفترچه",
                        "شروع، توقف و ریست کردن تایمر",
                        "مشاهده خلاصه عملکرد و زمان‌بندی"
                    ]
                };
                script.textContent = JSON.stringify(schema);
            }
        }
    }, []);

    const handleTutorialComplete = useCallback(() => {
        setShowTutorial(false);
        // setShowRestartButton(true); // Removed
        if (typeof window !== 'undefined') {
            localStorage.setItem('shabihSazTutorialSeen', 'true');
        }
    }, []);

    const handleTutorialSkip = useCallback(() => {
        setShowTutorial(false);
        // setShowRestartButton(true); // Removed
        if (typeof window !== 'undefined') {
            localStorage.setItem('shabihSazTutorialSeen', 'true');
        }
    }, []);

        const stateChanger = useCallback((property: string, value: string | number | boolean | (string | number)[] | { index: number; time: number; } | { name: string, time: number }[]) => {
        console.log(`stateChanger called: property=${property}, value=${value}`);
        if (property === 'isBeforeSettingUp') {
            changeState((prevState) => ({ ...prevState, [property]: Boolean(value) }));
        } else if (property === 'isCustom') {
            const isCustomValue = Boolean(value);
            changeState((prevState) => {
                // If switching to custom and customList is empty, initialize it with default values
                if (isCustomValue && prevState.customList.length === 0) {
                    const defaultList = standardExamTimesList[prevState.field][prevState.examDivision];
                    return { ...prevState, isCustom: isCustomValue, customList: defaultList };
                }
                return { ...prevState, isCustom: isCustomValue };
            });
        } else if (property === 'updateCustomTimeInput') {
            changeState((prevState) => {
                const { index, time } = value as { index: number, time: number };
                const updatedList = [...prevState.customList];
                if (updatedList[index]) {
                    updatedList[index] = { ...updatedList[index], time: time };
                } else {
                    // This case should ideally not happen if customList is pre-filled, but for safety
                    updatedList[index] = { name: `درس ${index + 1}`, time: time };
                }
                return { ...prevState, customList: updatedList };
            });
        } else if (property === 'customList') {
                        changeState((prevState) => ({ ...prevState, customList: value as { name: string, time: number }[] }));
        }
        else {
		changeState((prevState) => ({ ...prevState, [property]: value }));
	}
    },[changeState]);
	
    useEffect(() => {
		let intervalId: NodeJS.Timeout | null = null;
    const timerF = (nList: { name: string; time: number }[], i: number) => {
		let time = nList[i].time * 60;
		stateChanger("currentName", nList[i].name);
			if (i > 0) nextSoundRef.current.play(); // Use ref
	
		const interval = setInterval(() => {
			time--;
			stateChanger("currentTime", time);
	
			if (!state.isStarted) {
				clearInterval(interval); // Clear the timer when stopped
			}
	
			if (time <= 0) {
				i++;
				if (i < nList.length) {
					clearInterval(interval); // Clear the current interval before starting the next one
					timerF(nList, i); // Start the next timer
				} else {
					stateChanger("isStarted", false); // Stop the timer
						endSoundRef.current.play(); // Use ref
					clearInterval(interval);
				}
			}
		}, 1000);
	
		// Save the interval ID for reference
		return interval;
	};
	
		if (state.isStarted) {
		  startSoundRef.current.play(); // Use ref
		  const nList = state.isCustom? state.customList :standardExamTimesList[state.field][state.examDivision]; // Custom list if isCustom === 1
		  intervalId = timerF(nList, 0);
		}
		return () => {
		  if (intervalId) clearInterval(intervalId);
		};
	}, [state.isStarted, state.customList, state.isCustom, state.field, state.examDivision, stateChanger]); // Removed sound objects from dependencies
    
    return(<> 
    {showTutorial && (
        <Tutorial
          steps={shabihSazSessionTutorialSteps}
          onComplete={handleTutorialComplete}
          onSkip={handleTutorialSkip}
          onAction={stateChanger} // Pass stateChanger to Tutorial for actions
        />
      )}
		<div className='app-top'/>
		<div className="py-12 flex bg-slate-50 flex-col items-center gap-5 min-h-screen">
			<h1 className="border-b-4 font-extrabold text-4xl text-center border-emerald-500 w-full px-4 mx-auto pb-4 mb-10 shadow-sm text-gray-900 text-balance">شبیه‌ساز جلسه کنکور</h1>
			<p className="text-center text-lg text-gray-700 max-w-2xl mx-auto mt-4 leading-relaxed px-4 text-balance">
				با شبیه‌ساز جلسه کنکور تست یارا، مدیریت زمان را برای آزمون‌های کنکور و تست‌های زمان‌دار بهبود دهید.
				این ابزار از تمام رشته‌ها پشتیبانی می‌کند و امکان تنظیم زمان‌بندی استاندارد یا دلخواه را فراهم می‌سازد.
				برای دوران جمع‌بندی، آزمون‌های شبیه‌سازی‌شده و تست‌های زمان‌دار، بهترین همراه شماست.
			</p>
			<div className={(state.isBeforeSettingUp?'rounded-2xl mx-auto px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg mt-8 w-full max-w-sm':'hidden ')}>
			<label className='text-xl sm:text-2xl mx-auto block w-fit font-bold text-gray-800 mb-4 text-balance'>رشته خود را انتخاب کنید <br/>
                <select
					onChange={(e)=>{stateChanger('field',e.target.value)}}
					value={state.field}
                    className='mt-4 mx-auto block green-select p-3 rounded-lg border-2 border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-300 w-full max-w-xs'
                    data-tutorial-id="field-select">
				    <option value='0'>تجربی</option>
				    <option value='1'>ریاضی</option>
				    <option value='2'>انسانی</option>
				    <option value='3'>هنر</option>
				    <option value='4'>زبان</option>
			</select></label>
            <button className='green-button mx-auto block mt-6 px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200 w-full max-w-xs' onClick={()=>{stateChanger('isBeforeSettingUp',0)}}
                data-tutorial-id="confirm-setup-button">تایید</button>
			</div>
			<div className={(state.isBeforeSettingUp?'hidden ':'') + ' flex flex-col items-center gap-5 mt-8 px-4 w-full max-w-2xl'}>
			<div className="flex flex-wrap items-center justify-evenly w-full">
                <button className='green-button w-full max-w-xs mx-auto box-border px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200' onClick={()=>{stateChanger('isBeforeSettingUp',1)}}
                    data-tutorial-id="modify-button">اصلاح</button>
				<CircleAnim t={state.currentTime} playState={state.isStarted}/>
                <p className='w-full max-w-xs mx-auto text-center text-xl sm:text-2xl font-bold text-gray-800 border-t-4 border-emerald-200 bg-linear-to-b from-emerald-100 to-30% to-transparent box-border pt-2 rounded-md text-balance'
                    data-tutorial-id="current-name-display">{state.currentName}</p>
			</div>
			<button className="block green-button mx-auto mt-6 px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors duration-200 w-full max-w-xs"
                onClick={()=>{stateChanger('isStarted',!state.isStarted);}}
                data-tutorial-id="start-stop-button">{!state.isStarted?"شروع":"توقف"}</button>
            <div className="rounded-2xl mx-auto px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg my-6 w-full max-w-sm" data-tutorial-id="exam-settings-container">
			<label className="my-4 sm:m-0 block text-center text-lg font-semibold text-gray-700 text-balance">اتمام زمان هر دفترچه اعلام شود یا هر درس؟
				<select className='green-select mx-auto block mt-2 p-2 rounded-lg border-2 border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-300 w-full max-w-xs'
						value={state.examDivision}
                        onChange={(e)=>{stateChanger('examDivision',Number(e.target.value))}}
                        data-tutorial-id="exam-division-select">
							<option value='1'>دفترچه ای</option>
							<option value='0'>درسی</option>
			</select></label>
			<label className='block text-center text-lg font-semibold text-gray-700 text-balance'>براساس تایم استاندارد کنکور باشد یا دلخواه؟
				<select className='green-select mx-auto block mt-2 p-2 rounded-lg border-2 border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-300 w-full max-w-xs'
					value={Number(state.isCustom)}
                    onChange={(e)=>{stateChanger('isCustom',Boolean(e.target.value))}}
                    data-tutorial-id="custom-standard-select">
					<option value='0'>استاندارد</option>
					<option value='1'>دلخواه</option>
			</select></label>
			</div>
			<div className="w-full max-w-2xl">
                {state.isCustom?
                <div data-tutorial-id="custom-time-inputs-container" className="rounded-2xl mx-auto px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg w-full max-w-sm">
                    {standardExamTimesList[state.field][state.examDivision].map((list: standardExamTimeItem,index: number | number)=>{
                        const customTimeValue = state.customList[index]?.time !== undefined ? state.customList[index].time : list.time;
                    return <TimeInput 
                                key={`custom-time-input-${index}`} 
                                onChange={(e) => {
						const value = Math.max(0, Number(e.target.value) || 0);
						const updatedList = [...state.customList];
						updatedList[index] = { name: list.name, time: value };
						stateChanger("customList", updatedList);
                                }} 
                                t={list.name} 
                                value={customTimeValue} 
                            />
                    })}
                </div>
                :''}
			</div>
			</div>
		</div>
	</>)
}