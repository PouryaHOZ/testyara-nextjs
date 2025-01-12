import ExamQuestionElement from "@/app/ui/exam/exam-question-element";

export default async function Page({params}:{params: Promise<{id: string}>}){
    const examId = (await params).id;
    console.log(examId)
    return(<>
        <div className="app-top"/>
        <div className="mx-auto mt-10 flex flex-col gap-10 w-fit">
        {new Array(125).fill(null).map((_, i) => (
            <ExamQuestionElement key={i} src={`/exam-imgs/${examId}/${i+1}.png`} />
        ))}
        </div>
    </>)
}