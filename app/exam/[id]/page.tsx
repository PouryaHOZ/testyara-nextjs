import ExamClient from "@/app/ui/exam/exam-client";

export default async function Page({params}:{params: Promise<{id: string}>}){
    const examId = (await params).id;
    
    console.log(examId)
    return(<>
        <div className="app-top mb-10"/>
        <ExamClient examId={examId}/>
    </>)
}