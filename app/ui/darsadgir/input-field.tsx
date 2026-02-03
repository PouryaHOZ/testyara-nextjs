export default function InputField({ onChange, value, placeholder }:{placeholder:string, value:number | undefined, onChange:(e: React.ChangeEvent<HTMLInputElement>)=>void}) {
	return <input value={value} className="green-input my-2 text-center px-2 text-2xl" type="text" onChange={onChange} placeholder={placeholder}/>;
}
