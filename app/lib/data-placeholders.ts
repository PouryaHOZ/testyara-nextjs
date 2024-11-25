import { dropdownItem, standardExamTimeItem } from "./definitions";

export const dropdownList: {[key: string]: dropdownItem[]} ={
    A:[{
        title:"مصحح",
        href:'/mosaheh',
    },{
        title:"تخمین تراز",
        href:'/takhmin-taraz',
    },{
        title:"درصدگیر",
        href:'/darsadgir',
    },{
        title:"شبیه ساز جلسه",
        href:'/shabih-saz-jalaseh'
    }]
};

export const standardExamTimesList:standardExamTimeItem[][][] =[[	[{name:"زیست",time:45},{name:"فیزیک",time:40},{name:"شیمی",time:35},{name:"ریاضی",time:45},{name:"زمین",time:15}],
					[{name:"دفترچه اول",time:45},{name:"دفترچه دوم",time:75},{name:"دفترچه سوم",time:60}]],
				[	[{name:"ریاضی",time:70},{name:"فیزیک",time:45},{name:"شیمی",time:30}],
					[{name:"دفترچه اول",time:70},{name:"دفترچه دوم",time:45},{name:"دفترچه سوم",time:30}]],
				[	[{name:"ریاضی",time:30},{name:"زبان و ادبیات فارسی",time:30},{name:"علوم اجتماعی",time:25},{name:"روان شناسی",time:20},{name:"عربی",time:20},{name:"تاریخ و جغرافیا",time:20},{name:"اقتصاد",time:15},{name:"فلسفه و منطق",time:20}],
					[{name:"دفترچه اول",time:85},{name:"دفترچه دوم",time:75}]],
				[	[{name:"درک عمومی هنر",time:50},{name:"درک عمومی ریاضی فیزیک",time:40},{name:"خلاقیت تصویری و تجسمی",time:25}],
					[{name:"دفترچه",time:115}]],
				[	[{name:"زبان",time:105}],
					[{name:"دفترچه",time:105}]]];