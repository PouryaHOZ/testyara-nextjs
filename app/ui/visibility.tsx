'use client'
import { usePathname } from "next/navigation"
export default function Visibility({children} : {children: React.ReactNode}) {
    const pathname = usePathname().split('/')
    return(<>{
        (pathname[1]) ? (pathname[1] != 'dashboard' && pathname[1] != 'auth' && children)
        : (children)
    }</>)
}