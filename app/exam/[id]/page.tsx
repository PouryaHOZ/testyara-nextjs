import supabase from "@/app/lib/supabaseClient";
import ExamClient from "@/app/ui/exam/exam-client";

export default async function Page({params}:{params: Promise<{id: string}>}){
    const examId = (await params).id;
    const userId = 0;
    
    const getStatus = async () => {
            try{
            const { data, error } = await supabase
                .from('exam_sessions')
                .select('*')
                .eq('exam_id', examId)
                .eq('user_id', userId)
                .single()
            if(error){
                throw error
            }
            return data
            } catch (error) {
                console.error(error)
            }
    }
    const firstStatus = await getStatus()
    console.log('remainingTime',(new Date(firstStatus.finishes_at).getTime()- new Date().getTime())/60000 )
    //console.log(examId)
    return(<>
        <div className="app-top mb-10"/>
        <ExamClient firstStatus={firstStatus}/>
    </>)
}