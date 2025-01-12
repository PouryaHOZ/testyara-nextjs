'use client'
import { useEffect, useState } from "react";
import ExamQuestionElement from "./exam-question-element";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import { ClockIcon } from "@heroicons/react/24/outline";

export default function ExamClient({examId}:{examId:string}){
    const [subject, setSubject] = useState(0)
    const [booklet, setBooklet] = useState(0)
    const examStructureInfo = [
        {
            type:'9th grade',
            booklets:[
                {
                    title:'استعداد تحصیلی',
                    duration:75,
                    subjects:[
                        {
                            title:'قرآن و معارف اسلامی',
                            questionStart:1,
                            questionEnd:10,
                            coefficient:2,
                        },
                        {
                            title:'زبان و ادبیات فارسی',
                            questionStart:11,
                            questionEnd:25,
                            coefficient:2,
                        },
                        {
                            title:'مطالعات اجتماعی',
                            questionStart:26,
                            questionEnd:35,
                            coefficient:2,
                        },
                        {
                            title:'عربی',
                            questionStart:36,
                            questionEnd:45,
                            coefficient:1,
                        },
                        {
                            title:'علوم تجربی',
                            questionStart:46,
                            questionEnd:60,
                            coefficient:3,
                        },
                        {
                            title:'ریاضیات',
                            questionStart:61,
                            questionEnd:75,
                            coefficient:3,
                        }
                    ]
                },
                {
                    title:'استعداد تحلیلی',
                    duration:50,
                    subjects:[
                        {
                            title:'سوالات دفترچه',
                            questionStart:76,
                            questionEnd:125,
                        }
                    ]
                }
            ]
            
        }
    ]
    const [timer, setTimer] = useState(0)
    const [isFinished, setIsFinished] = useState(false)
    const timerJob = (time:number)=>{
        let timerTemp =time;
        const interval = setInterval(() => {
            timerTemp--
            setTimer(timerTemp)
            if(timerTemp <= 0){
                clearInterval(interval)
                timeOut()
            }
        },1000)
        return interval
    }
    const examFinished = ()=>{
        setIsFinished(true)
    }
    const timeOut = ()=>{
        if(examStructureInfo[0].booklets[booklet+1]){ //If there is a next booklet
            setBooklet(booklet+1)
            timerJob(examStructureInfo[0].booklets[booklet+1].duration*60)
        } else { //If there is no booklet remaining
            examFinished()
        }
    }
    useEffect(()=>{
        let interval: NodeJS.Timeout | null = null
        if(!isFinished){
            interval = timerJob(5)
        }
        return ()=>{
            if(interval) clearInterval(interval)
        }
    },[])
    return(<div className="w-3/4 mx-auto">
        <div className="w-full flex px-6 items-stretch flex-row-reverse h-20">
            {examStructureInfo[0].booklets[booklet+1]?
                (<button onClick={()=>setBooklet(booklet+1)} className="bg-red-500 mr-auto h-[52px] text-nowrap text-white rounded-2xl px-4 py-2 font-bold flex gap-1 items-center">دفترچه بعدی <ArrowLeftIcon className="size-6"/></button>)
                :
                (<button onClick={()=>setBooklet(booklet-1)} className="bg-red-500 w-[147px] mr-auto h-[52px] text-nowrap text-white rounded-2xl px-4 py-2 font-bold flex gap-1 justify-center items-center">اتمام آزمون</button>)
            }
            <h1 className="text-center mx-auto w-fit text-sm">
                    دفترچه {booklet+1}
                    <br/>
                    <span className="text-2xl font-bold">{examStructureInfo[0].booklets[booklet].title}</span>
            </h1>
            <h2 className="text-center flex w-[147px] ml-auto gap-1 items-center justify-center font-bold text-red-500 text-lg mb-5">
                <ClockIcon className="size-6"/>
                {(timer- timer%60)/60<10?'0'+(timer- timer%60)/60:(timer- timer%60)/60}:{timer%60<=10?'0'+(timer%60):timer%60}
            </h2>
        </div>
        <div className="flex justify-evenly w-2/3 mx-auto font-bold">
            {examStructureInfo[0].booklets[booklet].subjects.map((e,i)=>(
                <h1 key={'سربرگ-'+i}
                    className={"border-emerald-300 pb-2 hover:cursor-pointer " + (subject==i?' shadow-sm border-b-4 ': '')}
                    onClick={()=>setSubject(i)}>
                        {e.title}
                </h1>
            ))}
        </div>
        <h2 className="text-center text-emerald-800 mt-5">
            وقت پیشنهادی: <span className="font-bold">{examStructureInfo[0].booklets[booklet].subjects[subject].questionEnd-examStructureInfo[0].booklets[booklet].subjects[subject].questionStart+1} دقیقه</span>
        </h2>
        <div className="mx-auto flex flex-col gap-10 my-10 w-fit">
        {new Array(examStructureInfo[0].booklets[booklet].subjects[subject].questionEnd-examStructureInfo[0].booklets[booklet].subjects[subject].questionStart+1).fill(null).map((_, i) => (
            <ExamQuestionElement key={i} src={`/exam-imgs/${examId}/${examStructureInfo[0].booklets[booklet].subjects[subject].questionStart+i}.png`} />
        ))}
        </div>
    </div>)
}