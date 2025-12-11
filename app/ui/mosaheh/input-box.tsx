export default function InputBox({ph,oi,oc,cn}:{ph:string,oi?:(e: React.ChangeEvent<HTMLInputElement>)=>void,oc?:(e: React.ChangeEvent<HTMLInputElement>)=>void,cn:string}){
	return(<>
		<input type='text' onInput={oi} onChange={oc} className={cn + ' w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 text-right shadow-sm text-2xl'} placeholder={ph}/>
	</>);
}