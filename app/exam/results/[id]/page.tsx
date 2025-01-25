export default async function Page({params}:{params:Promise<{id:string}>}){
    const {id:exam_id} = await params
    return(<>
    <div className="app-top mb-10"/>
        <p>
            {exam_id}
        </p>
    </>)
}