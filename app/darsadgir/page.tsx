'use client'
import {useState, useEffect} from "react";
import InputField from '@/app/ui/darsadgir/input-field';
import { darsadgirStateType } from "../lib/definitions";


export default function Darsadgir(){
	const [state,changeState] = useState<darsadgirStateType>({mode:1,inputs:[undefined,undefined,undefined],resultA:'100%',resultB:'100%',resultC:'100%'});
	const stateChanger = (property: string | number, value: string) => {
		changeState(prevState => ({ ...prevState, [property]: value }));
	};
	const arrStateChanger = (entry: number, value: string) => {
		state.inputs[entry] = Number(value);
		changeState({ ...state });
	};
	const calc=()=>{
		const a = state.inputs[0] || undefined;
		const b = state.inputs[1] || undefined;
		const c = state.inputs[2] || undefined;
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
	}

	
	useEffect(()=>{
		calc()
	},[state.mode, state.inputs[0],state.inputs[1],state.inputs[2]]);
	return(<>
		<div className="app-top"/>
		<div className="flex items-center h-screen"><div className="container h-fit mx-auto mt-14">
			<div className="h-fit flex flex-col items-center md:block">
			<select title="مدل درصدگیری" className="green-select md:absolute text-2xl mt-10"
					value={state.mode}
					onChange={(e)=>{stateChanger('mode',e.target.value);}}>
				<option value='1'>درست - نادرست - نزده</option>
				<option value='2' >کل - درست - نادرست</option>
				<option value='3' >کل - درست - نزده</option>
				<option value='4' >کل - نادرست - نزده</option>
			</select>
			<div className="flex flex-col mx-auto w-fit mt-6 md:mt-0">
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
			<p className="mx-auto w-fit text-2xl font-bold text-emerald-900">{state.resultA}</p>
			<p className="mx-auto w-fit font-bold text-emerald-700">{`بازده: ${state.resultB} | پاسخدهی: ${state.resultC}`}</p>
		</div></div>
	</>);
}