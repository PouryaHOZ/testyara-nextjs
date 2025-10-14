import { headers } from "next/headers"
import { Suspense } from "react";
export default async function Visibility({children} : {children: React.ReactNode}) {
    const pathname = ((await headers()).get("x-current-path") || "/").split('/');
    return(<Suspense fallback={<div></div>}>{
        (pathname[1]) ? (pathname[1] != 'dashboard' && pathname[1] != 'auth' && children)
        : (children)
    }</Suspense>)
}