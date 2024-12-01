'use client'
import { useEffect, useState } from "react";
import CircleAnim from "../ui/shabih-saz-session/circle-animation";
import TimeInput from "../ui/shabih-saz-session/time-input";
import { shabihSazSessionStateType, standardExamTimeItem } from "../lib/definitions";
import { standardExamTimesList } from "../lib/data-placeholders";





export default function ShabihSazSession() {

	const startSound = new Audio("./snd/start.m4a");
	const nextSound = new Audio("./snd/next.m4a");
	const endSound = new Audio("./snd/end.m4a");
	useEffect(() => {
		startSound.load();
		nextSound.load();
		endSound.load();
	}, []);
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
	const stateChanger =  (property: string,value: boolean|number|{name:string,time:number}[]|string)=>{
		changeState((prevState) => ({ ...prevState, [property]: value }));
	}
	
    const timerF = (nList: { name: string; time: number }[], i: number) => {
		let time = nList[i].time * 60;
		stateChanger("currentName", nList[i].name);
		if (i > 0) nextSound.play();
	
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
					endSound.play();
					clearInterval(interval);
				}
			}
		}, 1000);
	
		// Save the interval ID for reference
		return interval;
	};
	
	useEffect(() => {
		let intervalId: NodeJS.Timeout | null = null;
		if (state.isStarted) {
		  startSound.play();
		  const nList = state.isCustom? state.customList :standardExamTimesList[state.field][state.examDivision]; // Custom list if isCustom === 1
		  intervalId = timerF(nList, 0);
		}
		return () => {
		  if (intervalId) clearInterval(intervalId);
		};
	}, [state.isStarted, state.customList, state.isCustom, state.field, state.examDivision]);
    
    return(<>
		<div className='app-top'/>
		<div className="mt-8 container mx-auto">
			<div className={(state.isBeforeSettingUp?'':'hidden ')}>
			<label className='text-lg sm:text-xl mx-auto block w-fit'>رشته خود را انتخاب کنید <br/>
                <select
					onChange={(e)=>{stateChanger('field',e.target.value)}}
					value={state.field}
					className='mt-2 mx-auto block green-select'>
				    <option value='0'>تجربی</option>
				    <option value='1'>ریاضی</option>
				    <option value='2'>انسانی</option>
				    <option value='3'>هنر</option>
				    <option value='4'>زبان</option>
			</select></label>
			<button className='green-button mx-auto block mt-4' onClick={()=>{stateChanger('isBeforeSettingUp',0)}}>تایید</button>
			</div>
			<div className={(state.isBeforeSettingUp?'hidden ':'')}>
			<div className="flex items-center justify-evenly">
				<button className='green-button w-44 mx-2 box-border' onClick={()=>{stateChanger('isBeforeSettingUp',1)}}>اصلاح</button>
				<CircleAnim t={state.currentTime} playState={state.isStarted}/>
				<p className='w-44 mx-2 text-center sm:text-xl border-t-4 border-emerald-200 bg-gradient-to-b from-emerald-100 to-30% to-transparent box-border'>{state.currentName}</p>
			</div>
			<button className="block green-button mx-auto mt-6"
				onClick={()=>{stateChanger('isStarted',!state.isStarted);}}>{!state.isStarted?"شروع":"توقف"}</button>
			<div className="sm:justify-evenly sm:flex my-6">
			<label className="my-4 sm:m-0 block text-center">اتمام زمان هر دفترچه اعلام شود یا هر درس؟
				<select className='green-select mx-auto block'
						value={state.examDivision}
						onChange={(e)=>{stateChanger('examDivision',Number(e.target.value))}}>
							<option value='1'>دفترچه ای</option>
							<option value='0'>درسی</option>
			</select></label>
			<label className='block text-center'>براساس تایم استاندارد کنکور باشد یا دلخواه؟
				<select className='green-select mx-auto block'
					value={Number(state.isCustom)}
					onChange={(e)=>{stateChanger('isCustom',Boolean(e.target.value))}}>
					<option value='0'>استاندارد</option>
					<option value='1'>دلخواه</option>
			</select></label>
			</div>
			<div>
				{state.isCustom?standardExamTimesList[state.field][state.examDivision].map((list: standardExamTimeItem,index: number | number)=>{
					return <TimeInput key={`custom-time-input-${index}`} onChange={(e) => {
						const value = Math.max(0, Number(e.target.value) || 0);
						const updatedList = [...state.customList];
						updatedList[index] = { name: list.name, time: value };
						console.log(updatedList, state.customList)
						stateChanger("customList", updatedList);
					  }} t={list.name}/>}):''}
			</div>
			</div>
		</div>
	</>)
}
