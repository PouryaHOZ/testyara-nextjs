export default function TimeInput({t, onChange, value}:{t:string, onChange:(_e:React.ChangeEvent<HTMLInputElement>)=>void, value:number}){
	return (<>
		<div className='flex flex-col items-center justify-center gap-2'>
		    <label className='text-center text-lg sm:text-xl font-medium text-gray-700 text-balance'>{t}</label>
		    <input 
		        className="w-full max-w-44 sm:w-44 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 text-center shadow-sm text-xl sm:text-2xl text-gray-800 placeholder:text-balance"
		        onChange={onChange} 
		        type='number' 
		        placeholder='زمان به دقیقه'
		        value={value}
		    />
		</div>
	</>);
}