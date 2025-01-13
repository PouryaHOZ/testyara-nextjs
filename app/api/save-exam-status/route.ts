import { NextResponse } from "next/server"
export async function POST(req: Request) {
    try{
        const questionData = await req.json()
        console.log('Received question data:', questionData)
    }catch(error){
        return NextResponse.json({'Error updating data ': error}, {status: 500})
    }
    return NextResponse.json({message:'Data updated successfully'}, {status: 200})
}