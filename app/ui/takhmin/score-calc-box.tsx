import { tarazToRank } from "@/app/lib/taraz-to-rank";
export function ScoreBox({title,scoreType,score,footerText}:{title:string,scoreType:string,score:number,footerText?:string}){
    return(<div className="flex flex-col items-center flex-1 font-bold gap-2 border-2 shadow-md rounded-2xl p-2 sm:p-4 py-2 w-full max-w-[200px]">
        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2 text-balance">{title}</h1>
        <h2 className="font-bold text-gray-500 text-xl text-balance">{scoreType}</h2>
        <div className="w-full px-4 flex flex-wrap gap-1 justify-center">
            <div className="flex flex-1 text-center flex-col gap-1 w-full max-w-[80px]">
                <p className="text-sm text-emerald-500 text-balance">خوش بینانه</p>
                <span className="border-b-green-300 border-b-2 text-emerald-900 text-center">{score+300}</span>
            </div>
            <div className="flex flex-1 text-center flex-col gap-1 w-full max-w-[80px]">
                <p className="text-sm text-amber-500 text-balance">منطقی</p>
                <p className="text-sm text-red-500 text-balance">بدبینانه</p>
                <span className="border-b-red-300 border-b-2 text-red-900 text-center">{score-300}</span>
            </div>
        </div>
        {footerText?(<p className="font-bold text-gray-500 text-xl text-balance">
            {footerText}
        </p>):<></>}
    </div>)
}

export function RankBox({title,score,field,type}:{title:string,score:number,field:number,type:number}){
    return(<div className="flex flex-col flex-1 items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 sm:p-4 py-2 max-w-[200px]">
        <h1 className="font-bold text-2xl text-green-700 border-b-4 pb-2 text-balance">{title}</h1>
        <div className="w-full px-4 flex flex-wrap gap-1 justify-center">
            <div className="flex flex-1 text-center flex-col gap-1 w-full max-w-[80px]">
                <p className="text-sm text-emerald-500 text-balance">خوش بینانه</p>
                <span className="border-b-green-300 bg-green-50 border-b-4 text-emerald-900 text-center">{tarazToRank(score+300,field,type)}</span>
            </div>
            <div className="flex flex-1 text-center flex-col gap-1 w-full max-w-[80px]">
                <p className="text-sm text-amber-500 text-balance">منطقی</p>
                <span className="border-b-amber-300 bg-amber-50 border-b-4 text-amber-900 text-center">{tarazToRank(score,field,type)}</span>
            </div>
            <div className="flex flex-1 text-center flex-col gap-1 w-full max-w-[80px]">
                <p className="text-sm text-red-500 text-balance">بدبینانه</p>
                <span className="border-b-red-300 bg-red-50 border-b-4 text-red-900 text-center">{tarazToRank(score-300,field,type)}</span>
            </div>
        </div>
    </div>)
}