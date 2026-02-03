export default function InputBox({ ph, oi, oc, cn }:{ph:string, oi?:(e: React.ChangeEvent<HTMLInputElement>)=>void, oc?:(e: React.ChangeEvent<HTMLInputElement>)=>void, cn:string}) {
	return (<>
		<input type='text' onInput={oi} onChange={oc} className={'duration-300 green-input block text-xl ' + cn} placeholder={ph}/>
	</>);
}
