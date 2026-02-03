import RankToTarazClient from '@/app/ui/takhmin/rank-to-taraz';
import { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'تبدیل "رتبه به تراز" و برعکس! کنکور 1405 و 1404 | دقت بالا!',
    description: 'تخمین تراز با استفاده از رتبه یا برعکس! با دقت بالا! رتبه خود را پیش بینی کنید، یا از همین الان برای آن برنامه ریزی کنید! امتحان کنید!',
};

export default function tarazToRank() {
    return (<>
        <div className="app-top"/>
        <RankToTarazClient/>
    </>);
}
