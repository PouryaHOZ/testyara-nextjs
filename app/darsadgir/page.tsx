'use client'
import {useState, useEffect} from "react";

function InputBox({oi, ph}:{ph:string, oi:(e: React.ChangeEvent<HTMLInputElement>)=>void}){
	return <input className="green-input my-2 text-center px-2 text-2xl" type="text" onInput={oi} placeholder={ph}/>
}
export default function Darsadgir(){
	const [state,changeState] = useState({mode:1,inputs:[0,0,0],resA:'100%',resB:'100%',resC:'100%'});
	const stateChanger =  (name: string,value: string)=>{changeState(values =>{ return {...values, [name]:value}})};
	const arrStateChanger =  (name: number,value: string)=>{const nstate=state; nstate.inputs[name]=Number(value); changeState(nstate)};
	const calc=()=>{
		const a = state.inputs[0];
		const b = state.inputs[1];
		const c = state.inputs[2];
		const m = state.mode;
		const resA = Math.round((m==1?(a-b/3)/(a+b+c):m==2?(b-c/3)/a:m==3?(b-(a-b-c)/3)/a:(a-b*4/3-c)/a)*10000)/100;
		const resB = Math.round((m==1?(a-b/3)/(a+b):m==2?(b-c/3)/(b+c):m==3?(b-(a-b-c)/3)/(a-c):(a-b*4/3-c)/(a-c))*10000)/100;
		const resC = Math.round((m==1?(a+b)/(a+b+c):m==2?(b+c)/a:(a-c)/a)*10000)/100;
		console.log(m)
		stateChanger('resA', isNaN(resA)? "100%":resA+"%");
		stateChanger('resB', isNaN(resB)? "100%":resB+"%");
		stateChanger('resC', isNaN(resC)? "100%":resC+"%");
	}
	
	useEffect(()=>{
		
	},[state.mode])
	return(<>
		<div className="app-top"/>
		<div className="flex items-center h-screen"><div className="container h-fit mx-auto mt-14">
			<div className="h-fit flex flex-col items-center md:block">
			<select className="green-select md:absolute text-2xl mt-10" onChange={(e)=>{stateChanger('mode',e.target.value);}}>
				<option value='1' selected>درست - نادرست - نزده</option>
				<option value='2' >کل - درست - نادرست</option>
				<option value='3' >کل - درست - نزده</option>
				<option value='4' >کل - نادرست - نزده</option>
			</select>
			<div className="flex flex-col mx-auto w-fit mt-6 md:mt-0">
				<InputBox ph={state.mode==1?"درست":"کل"} oi={(e: React.ChangeEvent<HTMLInputElement> )=>{arrStateChanger(0,e.target.value);calc()}}/>
				<InputBox ph={state.mode==1 || state.mode==4?"نادرست":"درست"} oi={(e: React.ChangeEvent<HTMLInputElement> )=>{arrStateChanger(1,e.target.value);calc()}}/>
				<InputBox ph={state.mode==2?"نادرست":"نزده"} oi={(e: React.ChangeEvent<HTMLInputElement>)=>{arrStateChanger(2,e.target.value);calc()}}/>
			</div>
			</div>
			<p className="mx-auto w-fit text-2xl font-bold text-emerald-900">{state.resA}</p>
			<p className="mx-auto w-fit font-bold text-emerald-700">{`بازده: ${state.resB} | پاسخدهی: ${state.resC}`}</p>
		</div></div>
	</>);
}