'use client'
import { useState } from "react";
import * as persianTools from "@persian-tools/persian-tools";

export default function Takhmin(){
    const [finalsTaraz, setFinalsTaraz] = useState(Array(21).fill(null).map(()=>({taraz:0, score:0})))
    const [konkourScores, setKonkourScores] = useState (Array(5).fill(null).map(()=>({score:0})))
    const [konkourAverage, setKonkourAverage] = useState(0)
    const [konkourTaraz, setKonkourTaraz] = useState(0)
    const [finalsAverageTaraz,setFinalsAverageTaraz] = useState(0)
    const tarazList=[
        //فارسی
        [0,0,3997,4077,4163,4244,4329,4410,4496,4582,4662,4775,4946,5011,5129,5209,5311,5494,5515,5756,5901,6261,6448,6690,6921,6921,7420,7806,8138,8557,8852,9453,10241,10928,11481],
        //زیست
        [0,0,3375,3448,3521,3587,3660,3733,3799,3931,3991,4196,4289,4328,4368,4686,4745,4917,4997,5182,5248,5433,5546,5804,5963,6234,6506,6784,7062,7465,7882,8359,8981,9901,10536],
        //دینی
        [0,0,3753,3893,4041,4181,4329,4448,4519,4596,4631,4715,4828,4982,5116,5495,5587,5762,5847,6121,6318,6479,6725,6887,7112,7386,7765,8032,8320,8644,9100,9452,10105,10724,11131],
        //شیمی
        [0,0,3587,3668,3740,3812,3892,3965,4037,4109,4165,4334,4382,4406,4430,4567,4719,4960,4984,5128,5233,5281,5377,5594,5634,5947,6124,6396,6693,6998,7343,7713,8266,9021,9807],
        //زبان
        [3156,0,3294,3363,3432,3500,3569,3638,3707,3776,3845,3913,3982,4051,4120,4189,4258,4317,4474,4582,4641,4926,5054,5349,5595,5801,5988,6234,6529,6942,7363,8083,8732,9695,10688],
        //ریاضی
        [0,0,4474,4566,4659,4751,4844,4948,5040,5133,5225,5318,5410,5503,5595,5688,5827,5988,6046,6139,6254,6428,6555,6751,6971,7133,7399,7618,7769,7988,8127,8520,8890,9399,10231],
        //عربی
        [0,0,4049,4126,4216,4293,4409,4524,4653,4769,4884,5013,5129,5244,5308,5463,5476,5604,5733,6015,6234,6350,6478,6581,6722,6902,7090,7346,7500,7795,8167,8526,9090,9526,10449],
        //فیزیک
        [0,0,4486,4550,4614,4640,4679,4717,4756,4871,4974,5064,5154,5244,5334,5476,5527,5540,5591,5771,5925,6067,6170,6350,6452,6722,6864,7069,7237,7519,7699,8162,8625,9216,9807],
        //سلامت
        [0,0,4493,4730,4865,5000,5034,5405,5507,5709,5912,6047,6216,6453,6689,7095,7264,7601,7703,7939,8108,8378,8649,9020,9088,9527,9730,10000,10203,10507,11149,11791,11892,11993,12027],
        //هویت
        [0,0,3045,3136,3227,3318,3455,3455,3591,3682,3818,4000,4045,4273,4409,4682,4773,4909,5091,5364,5500,5682,5773,6045,6227,6591,6773,7136,7500,7864,8273,8682,9091,9545,10000],
        ];
    const konkourTarazList = [3700,4800,6100,7400,8500,9800,10500,11300,12300,13500,14800]
    const rankList = [
        [1,20,70,90,190,220,650,1400,3000,5900,9900,14500,22500,33000,46000,60000,85000,110000,139000,190000],
        [1,5,10,20,35,60,100,250,400,700,1000,2000,3500,5000,7500,10000,18000,25000,39000,44000],
    ]
    const lessons = [
        {
            title:"فارسی 3",
            coefficient:11.09,
        },{
            title:"زیست 3",
            coefficient:11.45,
        },{
            title:"دینی 3",
            coefficient:8.47,
        },{
            title:"شیمی 3",
            coefficient:9.44,
        },{
            title:"زبان 3",
            coefficient:6.05,
        },{
            title:"ریاضی 3",
            coefficient:6.55,
        },{
            title:"عربی 3",
            coefficient:4.64,
        },{
            title:"فیزیک 3",
            coefficient:5.9,
        },{
            title:"سلامت",
            coefficient:1.76,
        },{
            title:"هویت",
            coefficient:1.31,
        },{
            title:"فارسی 2",
            coefficient:5.27,
        },{
            title:"زیست 2",
            coefficient:5.72,
        },{
            title:"دینی 2",
            coefficient:4.24,
        },{
            title:"شیمی 2",
            coefficient:4.72,
        },{
            title:"زبان 2",
            coefficient:2.94,
        },{
            title:"ریاضی 2",
            coefficient:1.97,
        },{
            title:"عربی 2",
            coefficient:2.32,
        },{
            title:"فیزیک 2",
            coefficient:2.36,
        },{
            title:"انسان و محیط",
            coefficient:0.88,
        },{
            title:"تاریخ",
            coefficient:1.02,
        },{
            title:"زمین",
            coefficient:1.90,
        }
    ]
    const konkourSubjects = [
        {
            title:"زیست",
            coefficient:12,
        },{
            title:"فیزیک",
            coefficient:7,
        },{
            title:"شیمی",
            coefficient:9,
        },{
            title:"ریاضی",
            coefficient:7,
        },{
            title:"زمین",
            coefficient:1,
        }
    ]
    return(<div className="mt-20 flex flex-col items-center gap-5 mb-20">
        <h1 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز امتحانات نهایی (دوازدهم)</h1>
        <table className="">
            <tbody className="gap-5 flex flex-col">
            <tr className="flex gap-6 sm:gap-2 justify-center flex-wrap">{ lessons.map((e,i)=>{

                return (<td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-5" key={"table-entry-"+i}>
                    <h1 className="font-bold text-3xl border-b-4 pb-2">{e.title}</h1>
                    <p className="font-bold text-gray-500 text-2xl">تراز: {finalsTaraz[i].taraz}</p>
                        <input
                        className="green-input"
                        placeholder="نمره درس"
                        onChange={(e)=>{
                            const index = i>9?i-10:i;
                            const updatedFinalsTaraz = [...finalsTaraz];
                            const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
                            const tarazEntry = input*4-46
                            const getTaraz = tarazList[index][tarazEntry>=0?tarazEntry:0]+1088
                            updatedFinalsTaraz[i] = {taraz:getTaraz, score:input};
                            setFinalsTaraz(updatedFinalsTaraz)
                            console.log(input,tarazEntry,getTaraz,index,i)
                            console.log(finalsTaraz)
                            setFinalsAverageTaraz(Math.floor(finalsTaraz.map((e,i)=>{return e.taraz*lessons[i].coefficient/100}).reduce((prev,curr)=>{return prev+curr})/100)*100)
                        }}/>
                        <p className="text-red-400">تاثیر در تراز کل: {Math.floor(finalsTaraz[i].taraz*lessons[i].coefficient/100)}</p>
                </td>)
                })}
            </tr>
            <tr className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                <td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-5 py-10">
                    <h1 className="font-bold text-3xl text-green-700 border-b-4 pb-2">تراز کل نهایی</h1>
                    <p className="font-bold text-gray-500 text-2xl">تراز: {finalsAverageTaraz - 300} - {finalsAverageTaraz + 300}</p>
                    <p className="font-bold text-gray-500 text-2xl">معدل کتبی: {
                        Math.floor(finalsTaraz.map((e,i)=>{return e.score*lessons[i].coefficient}).reduce((prev,curr)=>{return prev+curr}))/100
                    }</p>
                </td>
            </tr>
            <h1 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-sm">تخمین تراز کنکور</h1>
            <tr className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                {
                    konkourSubjects.map((e,i)=>{
                        return (<td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-5" key={"table-entry-"+i}>
                            <h1 className="font-bold text-3xl border-b-4 pb-2">{e.title}</h1>
                            <input
                            className="green-input"
                            placeholder="نمره درس"
                            onChange={(e)=>{
                                const updatedKonkourScores = [...konkourScores];
                                const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value))
                                updatedKonkourScores[i] = {score:input};
                                setKonkourScores(updatedKonkourScores)
                                console.log(input,i,updatedKonkourScores)
                                const newKonkourAverage = Math.round(updatedKonkourScores.map((e,i)=>{return e.score*konkourSubjects[i].coefficient*100/36}).reduce((prev,curr)=>{return prev+curr}))/100
                                const newKonkourTaraz = Math.floor(((konkourTarazList[Math.floor(newKonkourAverage/10)+1]-konkourTarazList[Math.floor(newKonkourAverage/10)])*(konkourAverage%10/10)+konkourTarazList[Math.floor(konkourAverage/10)])/100)*100
                                setKonkourAverage(Math.round(updatedKonkourScores.map((e,i)=>{return e.score*konkourSubjects[i].coefficient*100/36}).reduce((prev,curr)=>{return prev+curr}))/100)
                                setKonkourTaraz(newKonkourTaraz)
                            }}/>
                        </td>)
                    })
                }
            </tr>
            <tr className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                <td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-5 py-10">
                    <h1 className="font-bold text-3xl text-green-700 border-b-4 pb-2">تراز کنکور</h1>
                    <p className="font-bold text-gray-500 text-2xl">تراز: {konkourTaraz - 300} - {konkourTaraz + 300}</p>
                    <p className="font-bold text-gray-500 text-2xl">میانگین درصد: {
                        konkourAverage
                    }</p>
                </td>
            </tr>
            <tr className="flex gap-6 sm:gap-2 justify-center flex-wrap">
                <td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-5 py-10">
                    <h1 className="font-bold text-3xl text-green-700 border-b-4 pb-2">تراز کل</h1>
                    <p className="font-bold text-gray-500 text-2xl">تراز: {konkourTaraz*0.4+finalsAverageTaraz*0.6 - 300} - {konkourTaraz*0.4+finalsAverageTaraz*0.6 + 300}</p>
                </td>
                <td className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-5 py-10">
                    <h1 className="font-bold text-3xl text-green-700 border-b-4 pb-2">رتبه تخمینی</h1>
                    <p className="font-bold text-gray-500 text-2xl">رتبه: {
                        rankList[0].reduce((prev,curr,currentIndex)=>{
                            const tarazIndex = (13500 - (konkourTaraz*0.4+finalsAverageTaraz*0.6))/500
                            console.log(tarazIndex)
                            if (tarazIndex<=currentIndex) return prev;
                            return prev;
                        })
                        }</p>
                </td>
            </tr>
            </tbody>
        </table>
        </div>)
}