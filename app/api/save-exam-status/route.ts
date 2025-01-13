import supabase from "@/app/lib/supabaseClient"
import { NextResponse } from "next/server"
export async function POST(req: Request) {
    try{
        const questionData = await req.json()
        const error = (await supabase.from('exam_sessions')
        .update({
            status: questionData.status
        })
        .eq('exam_id', questionData.exam_id))
        .error
        if(error) throw error
    }catch(error){
        return NextResponse.json({'Error updating data ': error}, {status: 500})
    }
    return NextResponse.json({message:'Data updated successfully'}, {status: 200})
}