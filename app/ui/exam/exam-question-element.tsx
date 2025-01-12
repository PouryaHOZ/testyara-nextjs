import Image from 'next/image'
import circleIcon from '@/public/icons/circle.svg'
import noIcon from '@/public/icons/no.svg'
import minus from '@/public/icons/minus.svg'
export default function ExamQuestionElement({src}:{src:string}){
    return (
        <div className="flex">
            <div className="border-[#31778A] shadow-lg flex flex-col w-10 items-center h-36 py-3 gap-3 bg-[#E8FCFF] rounded-[0_16px_16px_0] mt-5" style={{outline:'solid #31778A'}}>
                <button className="size-8 bg-white shadow-md border-2 border-[#31778A] hover:bg-red-50 focus:bg-red-100 rounded-full"><Image src={minus} alt=''/></button>
                <button className="size-8 bg-white shadow-md border-2 border-[#31778A] hover:bg-indigo-50 focus:bg-indigo-100 rounded-full"><Image src={noIcon} alt=''/></button>
                <button className="size-8 bg-white shadow-md border-2 border-[#31778A] hover:bg-amber-50 focus:bg-amber-100 rounded-full"><Image src={circleIcon} className="size-5 mx-auto" alt=''/></button>
            </div>
            <div className="flex flex-col items-center">
                <div className="border-[#31778A] shadow-lg flex relative flex-col min-h-48 border-8 rounded-[30px] overflow-clip">
                    <Image alt="عکس سوال آزمون" src={src} width={768} height={480}/>
                </div>
                <div className="shadow-lg items-center flex justify-evenly w-72 h-12 bg-[#E8FCFF] rounded-[0_0_16px_16px] outline-4" style={{outline:'solid #31778A'}}>
                    <button className="size-10 hover:bg-[#E8FCFF] focus:bg-[#bbf2fa] focus:ring-2 focus:ring-[#91d1db] text-2xl shadow-md bg-white border-2 border-[#31778A] rounded-full">۱</button>
                    <button className="size-10 hover:bg-[#E8FCFF] focus:bg-[#bbf2fa] focus:ring-2 focus:ring-[#91d1db] text-2xl shadow-md bg-white border-2 border-[#31778A] rounded-full">۲</button>
                    <button className="size-10 hover:bg-[#E8FCFF] focus:bg-[#bbf2fa] focus:ring-2 focus:ring-[#91d1db] text-2xl shadow-md bg-white border-2 border-[#31778A] rounded-full">۳</button>
                    <button className="size-10 hover:bg-[#E8FCFF] focus:bg-[#bbf2fa] focus:ring-2 focus:ring-[#91d1db] text-2xl shadow-md bg-white border-2 border-[#31778A] rounded-full">۴</button>
                </div>
            </div>
        </div>)
}