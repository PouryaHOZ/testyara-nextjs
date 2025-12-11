'use client'
import { darsadgirStateType } from '@/app/lib/definitions';
import InputField from '@/app/ui/darsadgir/input-field';
import { useCallback, useEffect, useState } from 'react';
import { Tutorial } from "@/app/ui/components/tutorial";

const darsadgirTutorialSteps = [
  {
    text: "سلام به قهرمان‌های کنکور! من پویا هستم و اومدم تا بهتون یاد بدم چطور با ابزار درصدگیر تست یارا، درصدهاتون رو سریع و دقیق حساب کنید! آماده‌اید؟ بزن بریم!",
    characterPose: 'encouraging' as const,
  },
  {
    text: "اینجا می‌تونید روش درصدگیری مورد نظرتون رو انتخاب کنید. مثلاً: درست - نادرست - نزده! هر کدوم رو که دوست دارید انتخاب کنید.",
    highlightSelector: "select[title='مدل درصدگیری']",
    characterPose: 'pointing-right' as const,
  },
  {
    text: "حالا وقتشه که تعداد سوالات درست، نادرست یا نزده رو بر اساس حالتی که انتخاب کردید، توی این کادرها وارد کنید. نگران نباشید، خیلی راحته!",
    highlightSelector: ".flex.flex-col.mx-auto.w-fit.mt-2",
    characterPose: 'pointing-right' as const,
  },
  {
    text: "بوم! به محض اینکه اطلاعات رو وارد کنید، درصد شما مثل آب خوردن محاسبه و نمایش داده میشه! دیدید چقدر خفنه؟!",
    characterPose: 'default' as const,
  },
  {
    text: "آفرین به شما! حالا دیگه کاملاً آماده‌اید که از ابزار درصدگیر تست یارا استفاده کنید و درصدهای آزمون‌هاتون رو دقیق حساب کنید. موفق باشید در کنکور!",
    characterPose: 'encouraging' as const,
  },
];

export default function DarsadgirClient(){
    const [state,changeState] = useState<darsadgirStateType>({mode:1,inputs:[undefined,undefined,undefined],resultA:'100%',resultB:'100%',resultC:'100%'});
	const [showTutorial, setShowTutorial] = useState(false); // Default to false, will be set by useEffect

	useEffect(() => {
		if (typeof window !== 'undefined') {
			const tutorialSeen = localStorage.getItem('darsadgirTutorialSeen');
			if (!tutorialSeen) {
				setShowTutorial(true);
			}
		}
	}, []);

	const handleTutorialComplete = useCallback(() => {
		setShowTutorial(false);
		if (typeof window !== 'undefined') {
			localStorage.setItem('darsadgirTutorialSeen', 'true');
		}
	}, []);

	const handleTutorialSkip = useCallback(() => {
		setShowTutorial(false);
		if (typeof window !== 'undefined') {
			localStorage.setItem('darsadgirTutorialSeen', 'true');
		}
	}, []);

	const stateChanger = (property: string | number, value: string) => {
		changeState(prevState => ({ ...prevState, [property]: value }));
	};
	const arrStateChanger = (entry: number, value: string) => {
		state.inputs[entry] = Number(value);
		changeState({ ...state });
	};
	const calc=useCallback(()=>{
		const a = state.inputs[0] || 0;
		const b = state.inputs[1] || 0;
		const c = state.inputs[2] || 0;
		const m = state.mode;
		let resultA = 0;
		let resultB = 0;
		let resultC = 0;
		
		if (a !== undefined && b !== undefined && c !== undefined && m !== undefined) {
			switch (Number(m)) {
				case 1:
					resultA = Math.round((a-b/3)/(a+b+c)*10000)/100;
					resultB = Math.round((a-b/3)/(a+b)*10000)/100;
					resultC = Math.round((a+b)/(a+b+c)*10000)/100;
					break;
				case 2:
					resultA = Math.round((b-c/3)/a*10000)/100;
					resultB = Math.round((b-c/3)/(b+c)*10000)/100;
					resultC = Math.round((b+c)/a*10000)/100;
					break;
				case 3:
					resultA = Math.round((b-(a-b-c)/3)/a*10000)/100;
					resultB = Math.round((b-(a-b-c)/3)/(a-c)*10000)/100;
					resultC = Math.round((a-c)/a*10000)/100;
					break;
				case 4:
					resultA = Math.round((a-b*4/3-c)/a*10000)/100;
					resultB = Math.round((a-b*4/3-c)/(a-c)*10000)/100;
					resultC = Math.round((a-c)/a*10000)/100;
					break;
				default:
					console.error("کد مدل تعریف نشده است:", m);
			}
		} else {
			console.error("بعضی از مقادیر تعریف نشده اند.");
		}
		
		stateChanger('resultA', isNaN(resultA)? "100%":resultA+"%");
		stateChanger('resultB', isNaN(resultB)? "100%":resultB+"%");
		stateChanger('resultC', isNaN(resultC)? "100%":resultC+"%");
	},[state.inputs,state.mode])

	useEffect(()=>{
		calc()
	},[state.mode, state.inputs, calc]);
    return(<>
    {showTutorial && (
        <Tutorial
          steps={darsadgirTutorialSteps}
			onComplete={handleTutorialComplete}
			onSkip={handleTutorialSkip}
        />
      )}
		
        <div className="h-fit flex flex-col items-center gap-5 w-full">
            <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-xs mb-6">درصدگیر</h2>
            <p className="text-center text-gray-600 mb-6 max-w-xl px-4">
                اینجا می‌تونید روش درصدگیری مورد نظرتون رو انتخاب کنید و با وارد کردن تعداد سوالات درست، نادرست یا نزده،
                درصد خودتون رو به سرعت و دقت محاسبه کنید.
            </p>
            <select title="مدل درصدگیری" className="green-select p-3 rounded-lg border-2 border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-300 shadow-md text-xl sm:text-2xl mt-4 max-w-xs"
					value={state.mode}
					onChange={(e)=>{stateChanger('mode',e.target.value);}}>
				<option value='1'>درست - نادرست - نزده</option>
				<option value='2' >کل - درست - نادرست</option>
				<option value='3' >کل - درست - نزده</option>
				<option value='4' >کل - نادرست - نزده</option>
			</select>
			<div className="flex flex-col mx-auto w-fit mt-6 gap-4">
				<InputField placeholder={state.mode==1?"درست":"کل"}
							value={state.inputs[0] || undefined}
							onChange={(e: React.ChangeEvent<HTMLInputElement> )=>{arrStateChanger(0,e.target.value);}}/>
				<InputField placeholder={state.mode==1 || state.mode==4?"نادرست":"درست"}
							value={state.inputs[1] || undefined}
							onChange={(e: React.ChangeEvent<HTMLInputElement> )=>{arrStateChanger(1,e.target.value);}}/>
				<InputField placeholder={state.mode==2?"نادرست":"نزده"}
							value={state.inputs[2] || undefined}
							onChange={(e: React.ChangeEvent<HTMLInputElement>)=>{arrStateChanger(2,e.target.value);}}/>
			</div>
		</div>
		<p className="mx-auto w-fit text-4xl font-extrabold text-emerald-800 mt-8 mb-2">{state.resultA}</p>
		<p className="mx-auto w-fit text-xl font-bold text-emerald-600">{`بازده: ${state.resultB} | پاسخدهی: ${state.resultC}`}</p>
    </>)
}