import { Metadata } from "next";
import BankTestClient from "../ui/bank-test/bank-test-client";
export const metadata: Metadata = {
    title: "سوالات کنکور و نهایی طبقه بندی شده",
    description: "",
    keywords: [
    ]    
}

export default function BankTest(){
    return(<>
        <div className="app-top"/>
        <BankTestClient/>
    </>)
}