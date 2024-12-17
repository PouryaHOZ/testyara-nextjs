'use client'
import { useState } from "react"

type TabdilSahmiehState ={
    inputAPlaceholder:string,
    isWithRankAtAreaTwo:boolean,
    result: {
        baseRank:number|null,
        highRank:number|null,
        baseTaraz:number|null,
        highTaraz:number|null,
        fivePercentBaseRank:number|null,
        fivePercentHighRank:number|null,
        newBaseRank:number|null,
        newHighRank:number|null,
        newBaseTaraz:number|null,
        newHighTaraz:number|null,
    }|null
}

export default function TabdilSahmieh(){
    const ranksAtAreaTwo = [1,20,70,90,190,220,650,1400,3000,5900,9900,14500,22500,33000,46000,60000,85000,110000,139000,190000]
    const ranksAtAreaFivePercent = [1,5,10,20,35,60,100,250,400,700,1000,2000,3500,5000,7500,10000,18000,25000,39000,44000]
    const [state, setState] = useState<TabdilSahmiehState>({inputAPlaceholder:"رتبه منطقه",isWithRankAtAreaTwo:true,result:null});
    function calc(value:number){
        if(state.isWithRankAtAreaTwo){
            const baseIndex = ranksAtAreaTwo.reduce((prev,curr,currentIndex)=>{
                return curr>=value?prev:currentIndex;
            })
            const baseTaraz = 13500 - (baseIndex)*500
            const baseRankOnFivePrecent = ranksAtAreaFivePercent[baseIndex]
            const newRank = baseRankOnFivePrecent*0.5 + ranksAtAreaTwo[baseIndex]*0.5
            
            const newBaseIndex = ranksAtAreaTwo.reduce((prev,curr,currentIndex)=>{
                return curr>=newRank?prev:currentIndex;
            })
            const newBaseTaraz = 13500 - (newBaseIndex)*500
            setState(value=> ({...value,
                result:{
                baseRank:ranksAtAreaTwo[baseIndex],
                highRank:ranksAtAreaTwo[baseIndex+1],
                baseTaraz:baseTaraz,
                highTaraz:baseTaraz-500,
                fivePercentBaseRank:ranksAtAreaFivePercent[baseIndex],
                fivePercentHighRank:ranksAtAreaFivePercent[baseIndex+1],
                newBaseRank:ranksAtAreaTwo[newBaseIndex],
                newHighRank:ranksAtAreaTwo[newBaseIndex+1],
                newBaseTaraz:newBaseTaraz,
                newHighTaraz:newBaseTaraz-500,
            }}))
        }else {
            const highTaraz = value - value%500
            const highIndex = (13500 - highTaraz)/500
            const newRank = ranksAtAreaFivePercent[highIndex-1]*0.5 + ranksAtAreaTwo[highIndex-1]*0.5
            const newBaseIndex = ranksAtAreaTwo.reduce((prev,curr,currentIndex)=>{
                return curr>=newRank?prev:currentIndex;
            })
            const newBaseTaraz = 13500 - (newBaseIndex)*500
            setState(value=> ({...value,
                result:{
                baseRank:ranksAtAreaTwo[highIndex-1],
                highRank:ranksAtAreaTwo[highIndex],
                baseTaraz:highTaraz+500,
                highTaraz:highTaraz,
                fivePercentBaseRank:ranksAtAreaFivePercent[highIndex-1],
                fivePercentHighRank:ranksAtAreaFivePercent[highIndex],
                newBaseRank:ranksAtAreaTwo[newBaseIndex],
                newHighRank:ranksAtAreaTwo[newBaseIndex+1],
                newBaseTaraz:newBaseTaraz,
                newHighTaraz:newBaseTaraz-500,
            }}))
        }
    }
    
    return(<>
            <div className='app-top'/>
            <div className="flex flex-col gap-5 items-center">
            <div className="flex gap-5 h-full items-center justify-center mt-14 flex-wrap">
            <select
                className="green-select"
                onChange={(e)=>{setState(value=>({...value,
                    inputAPlaceholder:e.target.value==="0"?"رتبه منطقه":"تراز منطقه",
                    isWithRankAtAreaTwo:e.target.value==="0"?true:false}))}}
            >
                <option value="0">با رتبه منطقه</option>
                <option value="1">با تراز منطقه</option>
            </select>
            <input className="green-input" type="text" onChange={(e)=>calc(Number(e.target.value))} placeholder={state.inputAPlaceholder} />
            
        </div>
        {state.result&&<div className="flex flex-col gap-5">
                <h2 className="w-fit text-right font-bold text-2xl border-b-blue-600 border-b-4">بدون اثر سهمیه 5 درصد</h2>
                <p className="font-bold">بازه رتبه منطقه: {`${state.result.baseRank} - ${state.result.highRank}`}</p>
                <p className="font-bold">تراز منطقه: {`${state.result.baseTaraz} - ${state.result.highTaraz}`}</p>
                <h2 className="w-fit text-right font-bold text-2xl border-b-amber-600 border-b-4">در سهمیه 5 درصد</h2>
                <p className="font-bold">بازه رتبه منطقه: {`${state.result.fivePercentBaseRank} - ${state.result.fivePercentHighRank}`}</p>
                <p className="font-bold">تراز منطقه: {`${state.result.baseTaraz} - ${state.result.highTaraz}`}</p>
                <h2 className="w-fit text-right font-bold text-2xl border-b-emerald-600 border-b-4">با اثر سهمیه 5 درصد</h2>
                <p className="font-bold">بازه رتبه منطقه: {`${state.result.newBaseRank} - ${state.result.newHighRank}`}</p>
                <p className="font-bold">تراز منطقه: {`${state.result.newBaseTaraz} - ${state.result.newHighTaraz}`}</p>

            </div>}
            </div></>)
}