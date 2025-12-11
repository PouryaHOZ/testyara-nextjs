'use client';
import {UserCircleIcon , LockClosedIcon } from '@heroicons/react/24/solid'
import {useState } from 'react';

/*function FormInput({ph, type, value}:{ph:string, type:string, value:string}){
	const a = () => {
		switch(type){
		case '0':
		return 'submit';
		break;
		case '1':
		return 'password';
		break;
		case '2':
		return 'mail';
		break;
		case '3':
		return 'checkbox';
		break;
		default:
		return 'text';
		break;
	}}
	return(<input className='green-input rounded-xl shadow-xs p-2 m-2' placeholder={ph} value={value} type={a()}/>)
}*/


export default function LoginForm() {
	const [showPassword, changeShowPassword] = useState(false)
	
	return(
		<div className="min-h-screen flex items-center justify-center py-10">
			<form className="mx-auto rounded-xl w-[90%] max-w-sm h-fit bg-emerald-300 shadow-lg overflow-clip">
				<div className='flex-col flex justify-center'>
					<h1 className="text-2xl  text-center my-3 text-balance">برای ادامه وارد شوید</h1>
					<div className="bg-emerald-50 flex-col justify-center flex px-2 pt-8 pb-6 ">
						<div className='relative m-2 w-full'><UserCircleIcon className='inline-block size-5 ml-1'/><input name="number" className='green-input rounded-xl shadow-xs p-2 w-full' required placeholder='شماره (09xxxxxxxxx)' type='text'/></div>
						<div className='relative m-2 w-full'><LockClosedIcon className='inline-block size-5 ml-1'/><input name='password' className='green-input rounded-xl shadow-xs p-2 w-full' required placeholder='رمزعبور' type={showPassword?'text':'password'}/></div>
						<label className="text-left m-2 ml-3 text-balance">نمایش رمزعبور <input type='checkbox' name='checkbox' onChange={()=>{changeShowPassword(!showPassword)}} className='green-select'/></label>
						<button className='green-button m-2 mx-auto w-full max-w-xs' type="submit">ورود</button>
					</div>
				</div>
			</form>
		</div>
	);
}