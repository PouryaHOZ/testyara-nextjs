import TarazToRankClient from '@/app/ui/takhmin/taraz-to-rank';
import { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'تبدیل "تراز به رتبه" و برعکس! کنکور 1405 و 1404 | دقت بالا!',
    description: 'تخمین رتبه با استفاده از تراز یا برعکس! با دقت بالا! رتبه خود را پیش بینی کنید، یا از همین الان برای آن برنامه ریزی کنید! امتحان کنید!',
};

export default function tarazToRank() {
    return (<>
        <div className="app-top"/>
        <TarazToRankClient/>
    </>);
}
