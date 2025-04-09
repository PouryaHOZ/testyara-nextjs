'use client'
import { ChangeEvent, useState } from "react";
import * as persianTools from "@persian-tools/persian-tools";
import { tarazList, konkourTarazList, lessons,konkourSubjects } from "@/app/lib/data-placeholders";
import { tarazToRank } from "@/app/lib/taraz-to-rank";

export default function TakhminClient(){
    const [finalsTaraz, setFinalsTaraz] = useState(Array(21).fill(null).map(()=>({taraz:0, score:0})))
    const [konkourScores, setKonkourScores] = useState (Array(5).fill(null).map(()=>({score:0})))
    const [konkourAverage, setKonkourAverage] = useState(0)
    const [konkourTaraz, setKonkourTaraz] = useState(0)
    const [finalsAverage,setFinalsAverage] = useState({eleventh:{taraz:0, score:0},
        average:{taraz:0, score:0},
        twelfth:{taraz:0, score:0},
        tathirMosbat: false,
    })
    //const [finalsScoreInputType, setFinalsScoreInputType] = useState(0)
    const [isUndergraduatedBeforeThisYear] = useState(false)
    const [field, setField] = useState(0);
    const finalsLessonsAmount = [
        [21,23,25],
        [10,11,12],
    ]
    const changeExamGroup = (e: ChangeEvent<HTMLSelectElement>)=>{
        const value = Number(e.target.value)
        setField(value)
        setFinalsTaraz(Array(finalsLessonsAmount[Number(isUndergraduatedBeforeThisYear)][value]).fill(null).map(()=>({taraz:0, score:0})))
        setKonkourScores(Array(konkourSubjects[value].length).fill(null).map(()=>({score:0})))
    }
    const indexToScore = (n: number, index:number) => {return tarazList[field][index][n*4>=0?n*4:0]+1088};
    const finalsScoreInput = (e: ChangeEvent<HTMLInputElement>, i: number)=>{
        const index = field===0?i>19?i-11:i>9?i-10:i:field===1?i>20?i-12:i>10?i-10:i:i;
        //console.log(i)
        
        const updatedFinalsTaraz = [...finalsTaraz];
        const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
        //console.log(input)
        const getTaraz = indexToScore(input, index)
        updatedFinalsTaraz[i] = {taraz:getTaraz, score:input};
        setFinalsTaraz(updatedFinalsTaraz)
        //console.log(input,getTaraz,index,i)
        //console.log(updatedFinalsTaraz)
        const twelfthTaraz = Math.floor(updatedFinalsTaraz.map((e,i)=>{return ((field===1 && i<11)||(field===0 && i<10))?e.taraz*lessons[field][i].coefficient/100:0}).reduce((prev,curr)=>{return prev+curr})/(43*10/6))*100
        const eleventhTaraz = Math.floor(updatedFinalsTaraz.map((e,i)=>{return ((field===1 && i>10)||(field===0 && i>9))?e.taraz*lessons[field][i].coefficient/100:0}).reduce((prev,curr)=>{return prev+curr})/(17*10/6))*100
        const tathirMosbat = Boolean(eleventhTaraz>twelfthTaraz)
        const averageTaraz = tathirMosbat?Math.round(twelfthTaraz*43/60+eleventhTaraz*17/60):twelfthTaraz
        //console.log(twelfthTaraz,eleventhTaraz,averageTaraz)
        //console.log(finalsLessonsAmount[1][field])
        const eleventhScore = Math.round(updatedFinalsTaraz.map((e,i)=>{return (i>finalsLessonsAmount[1][field]-1)?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/(17*10/6)*100)/100
        const twelfthScore = Math.round(updatedFinalsTaraz.map((e,i)=>{return (i<finalsLessonsAmount[1][field])?e.score*lessons[field][i].coefficient:0}).reduce((prev,curr)=>{return prev+curr})/(43*10/6)*100)/100
        const averageScore = tathirMosbat?Math.round(updatedFinalsTaraz.map((e,i)=>{return e.score*lessons[field][i].coefficient}).reduce((prev,curr)=>{return prev+curr}))/100:twelfthScore
        setFinalsAverage({
            eleventh:{
                score:eleventhScore,
                taraz:eleventhTaraz,
            },
            average:{
                score:isUndergraduatedBeforeThisYear?twelfthScore:averageScore,
                taraz:isUndergraduatedBeforeThisYear?twelfthTaraz:averageTaraz,
            },
            twelfth:{
                score:twelfthScore,
                taraz:twelfthTaraz,
            },
            tathirMosbat: tathirMosbat,
        })
    }
    
    return(<div className="py-20 flex bg-slate-50 flex-col items-center gap-5">
        <h1 className="border-b-4 font-bold text-2xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز و رتبه کنکور و نهایی 1404 با تاثیر مثبت یازدهم!</h1>
        <label>گروه آزمایشی: <select
        className="green-select"
        onChange={(e)=>{
            changeExamGroup(e)
        }}>
            <option value={0}>تجربی</option>
            <option value={1}>ریاضی</option>
            {/*<option value={2}>انسانی</option>*/}
        </select></label>
        <div className="flex flex-col gap-5 mx-4 lg:mx-32">
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 text-2xl w-fit mx-auto my-5 font-bold border-indigo-400">نمرات امتحانات نهایی</h2>
            {/*<label className="font-bold text-center">میخوای معدل وارد کنی یا نمره درس به درس؟
                <select onChange={(e)=>{setFinalsScoreInputType(Number(e.target.value))}} className="green-select mt-2">
                <option value={0}>درس به درس</option>
                <option value={1}>معدل سال به سال</option>
            </select></label>*/}
            <div className="flex justify-evenly lg:justify-center gap-2 md:gap-8 flex-wrap">{ (0===0)?(lessons[field].map((e,i)=>{
                if(i<finalsLessonsAmount[Number(isUndergraduatedBeforeThisYear)][field] &&e.coefficient != 0){
                return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={"table-endivy-"+i}>
                    <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                    <p className="font-bold text-gray-500 text-xl">تراز: {Math.round(finalsTaraz[i].taraz/100)*100}</p>
                        <input
                        className="focus:ring duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-none w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-sm"
                        placeholder="نمره درس"
                        onChange={(e)=>{
                            finalsScoreInput(e,i)
                        }}/>
                        <p className="text-red-600 text-sm">تاثیر در تراز کل: {Math.floor(finalsTaraz[i].taraz*lessons[field][i].coefficient/100)}</p>
                </div>)}
                }))
                :
                (
                    <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={"table-endivy-0"}>
                        <h1 className="font-bold text-2xl border-b-4 pb-2">معدل دوازدهم</h1>
                        <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverage.twelfth.taraz}</p>
                            <input
                            className="focus:ring duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-none w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-sm"
                            placeholder="نمره درس"
                            onChange={(e)=>{
                                console.log(e)
                                new Array(finalsLessonsAmount[1][field]).fill(null).map((_,i)=>{finalsScoreInput(e,i)})
                            }}/>
                    </div>
                )}
            </div>
            <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                {!isUndergraduatedBeforeThisYear&&(<div className="flex flex-wrap w-full gap-2"><div className="flex flex-1 flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز دوازدهم</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.twelfth.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.twelfth.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.twelfth.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.twelfth.score
                    }</p>
                </div>
                <div className="flex flex-1 flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز یازدهم</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز </h2>
                    <span className="text-md">{
                            finalsAverage.tathirMosbat? <span className="text-emerald-700">تاثیر مثبت دارد!</span>:
                            <span className="text-red-700">تاثیر مثبت ندارد!</span>
                        }</span>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.eleventh.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.eleventh.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.eleventh.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.eleventh.score
                    }</p>
                </div></div>)}
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl w-full p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز نهایی</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.average.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.average.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.average.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.average.score
                    }</p>
                </div>
            </div>
            </div>
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز کنکور</h2>
            <div className="flex gap-6 sm:gap-2 justify-evenly flex-wrap">
                {
                    konkourSubjects[field].map((e,i)=>{
                        return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={"table-endivy-"+i}>
                            <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                            <input
                            className="focus:ring duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-none w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-sm"
                            placeholder="درصد"
                            onChange={(e)=>{
                                const newKonkourTarazList = konkourTarazList[field]
                                const updatedKonkourScores = [...konkourScores];
                                const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
                                updatedKonkourScores[i] = {score:input};
                                setKonkourScores(updatedKonkourScores)
                                //console.log(input,i,updatedKonkourScores)
                                const newKonkourAverage = Math.round(updatedKonkourScores.map((e,i)=>{return e.score*konkourSubjects[field][i].coefficient*100/(field===0?36:28)}).reduce((prev,curr)=>{return prev+curr}))/100
                                const index = newKonkourAverage/10
                                const indexFloor = Math.floor(index)
                                const newKonkourTaraz = Math.floor(((newKonkourTarazList[indexFloor+1]-newKonkourTarazList[indexFloor])*(index-indexFloor)+newKonkourTarazList[indexFloor])/100)*100
                                setKonkourAverage(newKonkourAverage)
                                setKonkourTaraz(newKonkourTaraz)
                            }}/>
                        </div>)
                    })
                }
            </div>
            <div className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl w-full p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کنکور</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{konkourTaraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{konkourTaraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{konkourTaraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">میانگین درصد: {
                        konkourAverage
                    }</p>
                </div>
            </div>
            </div>
            <div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">
            <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">نتیجه نهایی!</h2>
            
            {!isUndergraduatedBeforeThisYear&&(<div className="flex gap-2 justify-evenly flex-wrap px-4">
                <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز دوازدهم</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.twelfth.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.twelfth.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.twelfth.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.twelfth.score
                    }</p>
                </div>
                <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز یازدهم</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <span className="text-md">{
                            finalsAverage.tathirMosbat? <span className="text-emerald-700">تاثیر مثبت دارد!</span>:
                            <span className="text-red-700">تاثیر مثبت ندارد!</span>
                        }</span>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.eleventh.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.eleventh.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.eleventh.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.eleventh.score
                    }</p>
                </div>
            </div>)}
            <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز نهایی</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{finalsAverage.average.taraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{finalsAverage.average.taraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{finalsAverage.average.taraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">معدل کتبی: {
                        finalsAverage.average.score
                    }</p>
                </div>
                <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کنکور</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{konkourTaraz+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{konkourTaraz}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{konkourTaraz-300}</span>
                        </div>
                    </div>
                    <p className="font-bold text-gray-500 text-xl">میانگین درصد: {
                        konkourAverage
                    }</p>
                </div>
            </div>
            <div className="flex gap-2 justify-evenly mx-4 flex-wrap">
                <div className="flex flex-col items-center w-full font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">تراز کل</h1>
                    <h2 className="font-bold text-gray-500 text-xl">تراز</h2>
                    <div className="w-full px-4 flex gap-1">
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                            <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-amber-500">منطقی</p>
                            <span className="border-b-amber-300 border-b-2 text-amber-900 text-center">{konkourTaraz*0.4+finalsAverage.average.taraz*0.6}</span>
                        </div>
                        <div className="flex flex-1 text-center flex-col gap-1">
                            <p className="text-sm text-red-500">بدبینانه</p>
                        <span className="border-b-red-300 border-b-2 text-red-900 text-center">{konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center w-full font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                    <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در کشور</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,0)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,0)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,0)}</span>
                            </div>
                        </div>
                </div>
                <div className="flex gap-2 w-full justify-evenly flex-wrap">
                    <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در منطقه 1</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,1)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,1)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,1)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در منطقه 2</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,2)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,2)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,2)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در منطقه 3</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,3)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,3)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,3)}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2 w-full justify-evenly flex-wrap">
                    <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در سهمیه 5</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,4)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,4)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,4)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2">
                        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2">رتبه در سهمیه 25</h1>
                        <div className="w-full px-4 flex gap-1">
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-emerald-500 text-nowrap">خوش بینانه</p>
                                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6+300,field,5)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-amber-500">منطقی</p>
                                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6,field,5)}</span>
                            </div>
                            <div className="flex flex-1 text-center flex-col gap-1">
                                <p className="text-sm text-red-500">بدبینانه</p>
                                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(konkourTaraz*0.4+finalsAverage.average.taraz*0.6-300,field,5)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
        </div>)
}