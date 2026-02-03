export default function TimeInput({ t, onChange }:{t:string, onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void}) {
	return (<><div className='flex justify-center'><label className='text-center'>{t}<br/><input className="green-input mx-auto block" onChange={onChange} type='number' placeholder='زمان به دقیقه'/></label></div></>);
}
