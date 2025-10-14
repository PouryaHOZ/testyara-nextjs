import { headers } from "next/headers";

export default async function Visibility({ children }: { children: React.ReactNode }) {
    const pathname = ((await headers()).get("x-current-path") || "/").split('/');
    const showChildren = !pathname[1] || (pathname[1] !== 'dashboard' && pathname[1] !== 'auth');
  
    return <>{showChildren ? children : null}</>;
  }