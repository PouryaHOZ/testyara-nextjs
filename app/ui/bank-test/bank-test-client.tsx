import {haq} from '@/app/lib/bank-test/finals/chemistry'
export default function BankTestClient(){
    const question_bank = haq
    return(<>{
        question_bank.questions.map((e,i)=>{
            return (<div key={i}>
            </div>)
        })
    }
    </>)
}