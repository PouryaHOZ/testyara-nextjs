export default function TimeInput({t, onChange, value}:{t:string, onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void, value:number}){
	return (<>
		<div className='flex flex-col items-center justify-center gap-2'>
		    <label className='text-center text-lg font-medium text-gray-700'>{t}</label>
		    <input 
		        className="w-44 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 text-center shadow-sm text-2xl text-gray-800"
		        onChange={onChange} 
		        type='number' 
		        placeholder='زمان به دقیقه'
		        value={value}
		    />
		</div>
	</>);
}