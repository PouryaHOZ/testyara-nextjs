'use client'
import { useRouter } from "next/navigation";

export default function Reroute(){
    const router = useRouter();
    router.push('/shabih-saz-jalaseh');
    return(<></>)
}