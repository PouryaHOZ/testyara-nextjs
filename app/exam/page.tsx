import ExamIntroductionElement from "../ui/exam/exam-introduction-element";

export default function examPage(){
    const examList = [
        {
            duration: 125,
            count:30,
            n:1,
            grade:6,
            type:'61403',
        },
        {
            duration: 125,
            count:125,
            n:1,
            grade:9,
            type:'91403',
        }
    ]
    return(<>
        <div className="app-top mb-10"/>
        <div className="mx-auto w-fit flex flex-col gap-5 py-5">
            <ExamIntroductionElement info={examList[0]}/>
            <ExamIntroductionElement info={examList[1]}/>
        </div>
    </>)
}