export default async function Form() {
	/*const userInfo = {
		field:'1',
		grade:'3'
	}
	const subjectList = {
		Finals:[[
	//Experimentals
	//12
	["فارسی","عربی","دینی","زبان","سلامت و بهداشت","علوم اجتماعی","ریاضی","زیست","فیزیک","شیمی"],
	//11
	["فارسی","عربی","دینی","زبان","انسان و محیط","تاریخ معاصر","ریاضی","زیست","فیزیک","شیمی","زمین"],
	],[
	//Mathematics
	//12
	["فارسی","عربی","دینی","زبان","سلامت و بهداشت","علوم اجتماعی","حسابان","هندسه","گسسته","فیزیک","شیمی"],
	//11
	["فارسی","عربی","دینی","زبان","انسان و محیط","تاریخ معاصر","حسابان","هندسه","آمار و احتمال","فیزیک","شیمی","زمین"],
	],[
	//Humanities
	//12
	["فارسی","دینی","زبان","سلامت و بهداشت","ریاضی و آمار","علوم و فنون ادبی","عربی","تاریخ","جغرافیا","جامعه شناسی","فلسفه"],
	//11
	["فارسی","دینی","زبان","انسان و محیط","ریاضی و آمار","علوم و فنون ادبی","عربی","تاریخ","جغرافیا","جامعه شناسی","فلسفه","روانشناسی"],
	]]
	,
	Konkour:[
	//Experimantals
	['زیست','فیزیک','شیمی','ریاضی','زمین'],
	//Mathematics
	['ریاضی','فیزیک','شیمی'],
	//Humanities
	['ریاضی',"اقتصاد","زبان و ادبیات فارسی","عربی","تاریخ و جغرافیا","علوم اجتماعی","فلسفه و منطق","روانشناسی"],
	]};*/
	return (<form className="">
	<div className="py-2">
		<h1 className="text-center font-bold  text-2xl shadow-xs py-2 bg-indigo-50">نمرات امتحانات کتبی (نهایی) سال {/*userInfo.grade*1+9*/}</h1>
		<div className="flex justify-evenly flex-wrap mx-2 my-5 gap-5">
			{/* subjectList.Finals[userInfo.field-1][3-userInfo.grade].map((inp)=>{return <label key={inp} className="flex flex-col basis-1/6 text-center items-center justify-between">{inp}<input className="green-input px-2 w-24 text-center" type="text" placeholder="نمره"/></label>})
			*/}
		</div>
		<h1 className="text-center font-bold  text-2xl shadow-xs py-2 bg-indigo-50">درصد های کنکور</h1>
		<div className="flex justify-evenly flex-wrap mx-2 my-5 gap-5">
			{/* subjectList.Konkour[userInfo.field-1].map((inp)=>{return <label key={inp} className="flex flex-col basis-1/6 text-center items-center justify-between">{inp}<input className="green-input px-2 w-24 text-center" type="text" placeholder="نمره"/></label>})
			*/}
		</div>
	</div>

	</form>);
}
