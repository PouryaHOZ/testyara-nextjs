'use client'
import { useState } from "react";
import ExamQuestionElement from "./exam-question-element";

export default function ExamClient({examId}:{examId:string}){
    const [subject, setSubject] = useState(0)
    const examStructureInfo = [
        {
            type:'9th grade',
            booklets:[
                {
                    title:'استعداد تحلیلی',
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
    console.log(examStructureInfo[0].booklets[0].subjects[subject].questionStart)
    return(<>
        <div className="flex justify-evenly w-2/3 mx-auto font-bold">
            {examStructureInfo[0].booklets[0].subjects.map((e,i)=>(
                <h1 key={'سربرگ-'+i}
                    className={"border-emerald-300 pb-2 hover:cursor-pointer " + (subject==i?' shadow-sm border-b-4 ': '')}
                    onClick={()=>setSubject(i)}>
                        {e.title}
                </h1>
            ))}
        </div>
        <div className="mx-auto flex flex-col gap-10 my-10 w-fit">
        {new Array(examStructureInfo[0].booklets[0].subjects[subject].questionEnd-examStructureInfo[0].booklets[0].subjects[subject].questionStart+1).fill(null).map((_, i) => (
            <ExamQuestionElement key={i} src={`/exam-imgs/${examId}/${examStructureInfo[0].booklets[0].subjects[subject].questionStart+i}.png`} />
        ))}
        </div>
    </>)
}