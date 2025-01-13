'use client'
import { useEffect, useRef, useState } from "react";
import ExamQuestionElement from "./exam-question-element";
import { ArrowLeftIcon } from "@heroicons/react/20/solid";
import { ClockIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { examStructureInfo } from "@/app/lib/data-placeholders";
import supabase from "@/app/lib/supabaseClient";

export default function ExamClient({firstStatus}:{firstStatus:{created_at:string, finishes_at:string, status:[], exam_id:string, user_id:string, type:string}}){
    const [subject, setSubject] = useState(0)
    const [filter, setFilter] = useState(0)
    const [status, setStatus] = useState<{answer:number,flag:number}[]>(firstStatus.status)
    const [booklet, setBooklet] = useState(0)
    const [firstLoad, setFirstLoad] = useState(true)

    const currentTimePos = useRef({ totalDuration: 0, currentIndex: 0, remainingTimeOfBooklet: 0, })

    const syncTime = () => {
        const remainingTime = Math.floor((new Date(firstStatus.finishes_at).getTime() - new Date().getTime() )/1000)
        const consumedTime = examStructureInfo[0].duration*60 - remainingTime
        console.log('remainingTime', remainingTime/60, 'consumedTime', consumedTime/60)
        const currentTimePos = examStructureInfo[0].booklets.reduce((accumulator, currentBooklet, currentIndex) => {
            if (accumulator.totalDuration <= consumedTime/60) {    
                console.log(1)
                accumulator.totalDuration += currentBooklet.duration;
                accumulator.currentIndex = currentIndex;
            }
            accumulator.remainingTimeOfBooklet =  accumulator.totalDuration*60 - consumedTime
            console.log('remainingTimeOfBooklet', accumulator.remainingTimeOfBooklet, accumulator.remainingTimeOfBooklet/60)
            console.log('accumulator', accumulator)
            return accumulator;
        }, { totalDuration: 0, currentIndex: 0, remainingTimeOfBooklet:0 });
        setBooklet(currentTimePos.currentIndex)
        console.log(currentTimePos.currentIndex)
        return currentTimePos;
    }

    const setRemainingTime = async() => {
        console.log('started')
        try{
        const currentTimePos = examStructureInfo[0].booklets.reduce((accumulator, currentBooklet, currentIndex) => {
            if (currentIndex>=booklet+1) {
                accumulator.remainingTime += currentBooklet.duration;
            }
            return accumulator;
        }, { remainingTime: 0 });
        console.log('remaining time', currentTimePos.remainingTime)
        
        const error = (await supabase.from('exam_sessions')
        .update({
            finishes_at: new Date(new Date().getTime() + currentTimePos.remainingTime* 60000).toISOString()
        })
        .eq('exam_id', firstStatus.exam_id)).error;
        console.log('error', error)
        if(error) throw error
        } catch (error) {
            console.error(error);
        }
    }
    
    const router = useRouter()

    const [timer, setTimer] = useState(671)

    const timerJob = (time:number) => {
        setTimer(time);
        const interval = setInterval(() => {
            setTimer((prevTimer) => {
                if (prevTimer <= 1) {
                    clearInterval(interval);
                    timeOut();
                    return 0;
                }
                return prevTimer - 1;
            });
        }, 1000);
        return interval;
    };
    const examFinished = async()=>{
        try{
            const error = (await supabase.from('exam_sessions')
        .update({
            finishes_at: new Date().toISOString()
        })
        .eq('exam_id', firstStatus.exam_id)).error;
        if (error) throw error
        router.push('/exam')
        } catch (error) {
            console.error(error);
        }
        
    }
    const timeOut = async()=>{
        if(examStructureInfo[0].booklets[booklet+1]){ //If there is a next booklet
            setBooklet(booklet+1)
            currentTimePos.current.remainingTimeOfBooklet = examStructureInfo[0].booklets[booklet].duration * 60;
            await setRemainingTime()
        } else { //If there is no booklet remaining
            await examFinished()
        }
    }
    useEffect(()=>{        
        if(firstLoad) {currentTimePos.current = syncTime(); setFirstLoad(false)}
        console.log(currentTimePos&&currentTimePos.current.remainingTimeOfBooklet/60, examStructureInfo[0].booklets[booklet].duration)
        console.log('timer',currentTimePos ? currentTimePos.current.remainingTimeOfBooklet/60 : examStructureInfo[0].booklets[booklet].duration * 60)
        const interval = timerJob(currentTimePos ? currentTimePos.current.remainingTimeOfBooklet : examStructureInfo[0].booklets[booklet].duration * 60)
        return ()=> clearInterval(interval)
    },[booklet])
    return(<div className="lg:w-3/4 mx-auto">
        <div className="w-full grid px-6 grid-cols-5 h-20">
            <h2 className="text-center flex ml-auto gap-1 items-center justify-center font-bold text-red-500 text-lg mb-5">
                <ClockIcon className="size-6"/>
                {(timer- timer%60)/60<10?'0'+(timer- timer%60)/60:(timer- timer%60)/60}:{timer%60<10?'0'+(timer%60):timer%60}
            </h2>
            <div></div>
            <h1 className="text-center mx-auto w-fit text-sm">
                    دفترچه {booklet+1}
                    <br/>
                    <span className="text-2xl font-bold">{examStructureInfo[0].booklets[booklet].title}</span>
            </h1>
            <label className="flex flex-col items-center font-bold">
                فیلتر
                <select className="shadow-lg py-1 px-2 rounded-2xl bg-emerald-50"
                        value={filter}
                        onChange={e=>setFilter(Number(e.target.value))}>
                <option value="0">همه</option>
                <option value="1">سوالات بدون پاسخ</option>
                <option value="2">سوالات با پاسخ</option>
                <option value="3">سوالات بدون علامت</option>
                <option value="4">سوالات با علامت منها</option>
                <option value="5">سوالات با علامت ضربدر</option>
                <option value="6">سوالات با علامت دایره</option>
            </select></label>
            {examStructureInfo[0].booklets[booklet+1]?
                (<button type='button' onClick={()=>timeOut()} className="bg-red-500 mr-auto h-[52px] text-nowrap text-white rounded-2xl px-4 py-2 font-bold flex gap-1 items-center">دفترچه بعدی <ArrowLeftIcon className="size-6"/></button>)
                :
                (<button type='button' onClick={()=>timeOut()} className="bg-red-500 mr-auto h-[52px] text-nowrap text-white rounded-2xl px-4 py-2 font-bold flex gap-1 justify-center items-center">اتمام آزمون</button>)
            }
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
            <ExamQuestionElement status={status} setStatus={setStatus} exam_id={firstStatus.exam_id} n={i+examStructureInfo[0].booklets[booklet].subjects[subject].questionStart-1} filter={filter} key={i} src={`/exam-imgs/${firstStatus.type}/${examStructureInfo[0].booklets[booklet].subjects[subject].questionStart+i}.png`} />
        ))}
        </div>
    </div>)
}